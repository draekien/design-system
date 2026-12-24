import type * as React from "react"
import { buttonGuidelines } from "../components/button/button.guidelines.tsx"
import { buttonSpecification } from "../components/button/button.specifications.tsx"
import type { Guidelines } from "../components/guideline.ts"
import type { Specification } from "../components/specification.ts"

/** What each component has written for its Specifications, Guidelines and Accessibility tabs, by item name. */
export const sectionContent: Readonly<
  Partial<
    Record<
      string,
      {
        specifications?: Specification
        guidelines?: Guidelines
        accessibility?: React.ComponentType
      }
    >
  >
> = {
  button: { specifications: buttonSpecification, guidelines: buttonGuidelines },
}
