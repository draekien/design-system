import { defineConfig } from "@terrazzo/cli"
import type { Config } from "@terrazzo/parser"
import css from "@terrazzo/plugin-css"
import tailwind from "@terrazzo/plugin-tailwind"
import { type CnGroups, cnConfig } from "./tokens/cn-config.ts"
import { toRegistryCss } from "./tokens/derive.ts"
import { registryTheme } from "./tokens/registry-theme.ts"
import { oklch, presetRules, seedRules, seedTheme } from "./tokens/seed-theme.ts"

const presets = new URL("./tokens/presets.tokens.json", import.meta.url)

const dimension = ({ value, unit }: { value: number; unit: string }) => `${value}${unit}`

const unitExtension = "me.wpei.unit"

const easingExtension = "me.wpei.easing"

const withoutThemeTokens = (contents: string) =>
  contents
    .split("\n")
    .filter((line) => !line.trim().startsWith("--theme-"))
    .join("\n")

const themeGroups: CnGroups = {
  font: null,
  color: null,
  radius: "theme",
  spacing: "theme",
  text: "theme",
  shadow: "theme",
  "transition-duration": "duration",
  "transition-delay": "delay",
  ease: "theme",
  "z-index": "z",
  container: "theme",
}

export const tokensConfig = {
  tokens: ["./tokens/tokens.resolver.json"],
  outDir: "./styles/",
  plugins: [
    css({
      filename: "tokens.gen.css",
      variableName: (token) =>
        token.id === "radius.base"
          ? "--radius"
          : `--${token.id.replace(/^(semantic\.(color|opacity)|component)\./, "").replaceAll(".", "-")}`,
      transform(token) {
        if (token.$type === "color" && !token.id.startsWith("theme.")) {
          return oklch(token.$value)
        }
        if (token.$type === "number" && token.id.startsWith("theme.radius.")) {
          return token.$value === 1 ? "var(--radius)" : `calc(var(--radius) * ${token.$value})`
        }
        if (token.$type === "typography") {
          const { fontSize, fontWeight, lineHeight, letterSpacing } = token.$value
          return {
            "font-size": dimension(fontSize),
            "font-weight": String(fontWeight),
            "line-height":
              typeof lineHeight === "number" ? String(lineHeight) : dimension(lineHeight),
            "letter-spacing": dimension(letterSpacing),
          }
        }
        if (token.$type === "number" && typeof token.$extensions?.[unitExtension] === "string") {
          return `${token.$value}${token.$extensions[unitExtension]}`
        }
        const easing = token.$extensions?.[easingExtension]
        if (token.$type === "cubicBezier" && typeof easing === "string") {
          return easing
        }
      },
      permutations: [
        {
          input: { theme: "light" },
          exclude: ["color.**"],
          prepare: (contents) => `:root {\n  ${withoutThemeTokens(contents)}\n}`,
        },
        {
          input: { theme: "dark" },
          exclude: ["color.**", "radius.**", "component.**"],
          prepare: (contents) => `.dark {\n  ${withoutThemeTokens(contents)}\n}`,
        },
      ],
    }),
    tailwind({
      template: new URL("./tokens/theme.template.css", import.meta.url).href,
      filename: "theme.gen.css",
      theme: Object.fromEntries(
        Object.keys(themeGroups).map((group) => [group, [`theme.${group}.*`]])
      ),
    }),
    seedTheme({ presets }),
    registryTheme({
      registry: new URL("./registry.json", import.meta.url),
      item: "tokens",
      css: ({ getTransforms }) => ({
        tokens: toRegistryCss(seedRules(getTransforms)),
        "theme-presets": toRegistryCss(presetRules(presets)),
      }),
    }),
    cnConfig({ file: new URL("./lib/cn.ts", import.meta.url), groups: themeGroups }),
  ],
} satisfies Config

export default defineConfig(tokensConfig)
