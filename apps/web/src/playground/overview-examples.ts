import type { ComponentDocs, DocExample } from "../components/item-docs.ts"
import type { ComponentSpecimen } from "./component-specimens.tsx"

/** Overview's examples: the specimen first, listed once when it is already one of the examples. */
export function overviewExamples(
  docs: ComponentDocs,
  specimen: ComponentSpecimen
): readonly [DocExample, ...Array<DocExample>] {
  const shown = docs.examples.find((example) => example.Preview === specimen.Preview)
  if (shown !== undefined) {
    return [shown, ...docs.examples.filter((example) => example !== shown)]
  }
  const { fileName, code, Preview, title, description, states } = specimen
  if (title === undefined || description === undefined) {
    throw new Error(`${fileName} is not an example; give it a title and a description.`)
  }
  return [
    {
      name: fileName.replace(/\.tsx$/, ""),
      title,
      description,
      Preview,
      source: code,
      ...(states && { states }),
    },
    ...docs.examples,
  ]
}
