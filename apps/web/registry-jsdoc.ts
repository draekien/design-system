import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { type Comment, parseSync } from "oxc-parser"
import type { Plugin } from "vite"

export type PartNotes = { description: string; props: Readonly<Record<string, string>> }

type Node = { type: string; start: number; end: number; [key: string]: unknown }

const virtualId = "virtual:registry-jsdoc"
const resolvedId = `\0${virtualId}`

function isNode(value: unknown): value is Node {
  return typeof value === "object" && value !== null && "type" in value && "start" in value
}

function children(node: object): ReadonlyArray<Node> {
  return Object.values(node).flatMap((value) =>
    Array.isArray(value) ? value.filter(isNode) : isNode(value) ? [value] : []
  )
}

function nodes(value: unknown): ReadonlyArray<Node> {
  return Array.isArray(value) ? value.filter(isNode) : []
}

function clean(comment: Comment): string {
  return comment.value
    .replace(/^\*/, "")
    .split("\n")
    .map((line) => line.replace(/^\s*\* ?/, "").trim())
    .join(" ")
    .replaceAll(/\{@link\s+([^}\s]+)\s*\}/g, "$1")
    .replaceAll(/\s+/g, " ")
    .trim()
}

function name(node: unknown): string | null {
  return isNode(node) && node.type === "Identifier" && typeof node.name === "string"
    ? node.name
    : null
}

/** Reads the JSDoc of every exported function in one registry file, keyed by function name, with the JSDoc of each prop in its `<Name>Props` type or its inline props type. */
export function readJsdoc(fileName: string, source: string): Readonly<Record<string, PartNotes>> {
  const { program, comments } = parseSync(fileName, source, { lang: "tsx" })
  const docs = comments.filter(
    (comment) => comment.type === "Block" && comment.value.startsWith("*")
  )

  function leading(node: Node): string {
    const comment = docs.filter((doc) => doc.end <= node.start).at(-1)
    return comment !== undefined && source.slice(comment.end, node.start).trim() === ""
      ? clean(comment)
      : ""
  }

  const aliases = new Map(
    children(program).flatMap((statement) => {
      const declaration =
        statement.type === "ExportNamedDeclaration" ? statement.declaration : statement
      return isNode(declaration) && declaration.type === "TSTypeAliasDeclaration"
        ? [[name(declaration.id), declaration.typeAnnotation] as const]
        : []
    })
  )

  function members(node: unknown, seen: ReadonlySet<string>): ReadonlyArray<Node> {
    if (!isNode(node)) {
      return []
    }
    switch (node.type) {
      case "TSTypeAnnotation":
      case "TSParenthesizedType":
        return members(node.typeAnnotation, seen)
      case "TSIntersectionType":
      case "TSUnionType":
        return nodes(node.types).flatMap((type) => members(type, seen))
      case "TSTypeLiteral":
        return nodes(node.members).filter((member) => member.type === "TSPropertySignature")
      case "TSTypeReference": {
        const reference = name(node.typeName)
        if (reference === "Readonly" && isNode(node.typeArguments)) {
          return nodes(node.typeArguments.params).flatMap((type) => members(type, seen))
        }
        return reference === null || seen.has(reference)
          ? []
          : members(aliases.get(reference), new Set([...seen, reference]))
      }
      default:
        return []
    }
  }

  function props(node: unknown): Record<string, string> {
    return Object.fromEntries(
      members(node, new Set()).flatMap((member) => {
        const key = name(member.key)
        const note = leading(member)
        return key === null || note === "" ? [] : [[key, note]]
      })
    )
  }

  const exported = children(program).flatMap((statement) =>
    statement.type === "ExportNamedDeclaration" && isNode(statement.declaration)
      ? [{ statement, declaration: statement.declaration }]
      : []
  )

  return Object.fromEntries(
    exported.flatMap(({ statement, declaration }) => {
      const part = name(declaration.id)
      if (declaration.type !== "FunctionDeclaration" || part === null) {
        return []
      }
      const [first] = Array.isArray(declaration.params) ? declaration.params : []
      const notes: PartNotes = {
        description: leading(statement),
        props: {
          ...props(aliases.get(`${part}Props`)),
          ...props(isNode(first) ? first.typeAnnotation : null),
        },
      }
      return [[part, notes]]
    })
  )
}

function componentFiles(directory: string): ReadonlyArray<string> {
  return readdirSync(directory).filter(
    (file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx")
  )
}

/** Reads every component in `directory`, throwing when two files export a part with the same name. */
export function readRegistryJsdoc(directory: string): Readonly<Record<string, PartNotes>> {
  const entries = componentFiles(directory).flatMap((file) =>
    Object.entries(readJsdoc(file, readFileSync(path.join(directory, file), "utf-8")))
  )
  const names = entries.map(([part]) => part)
  const duplicate = names.find((part, index) => names.indexOf(part) !== index)
  if (duplicate !== undefined) {
    throw new Error(`Two registry components export ${duplicate}.`)
  }
  return Object.fromEntries(entries)
}

/** Serves `virtual:registry-jsdoc`: the JSDoc of every part in `directory`, for the API tables. */
export function registryJsdoc(directory: string): Plugin {
  return {
    name: "registry-jsdoc",
    resolveId(id) {
      return id === virtualId ? resolvedId : null
    },
    load(id) {
      if (id !== resolvedId) {
        return null
      }
      for (const file of componentFiles(directory)) {
        this.addWatchFile(path.join(directory, file))
      }
      return `export default ${JSON.stringify(readRegistryJsdoc(directory))}`
    },
  }
}
