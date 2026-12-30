import type { Accessibility } from "../components/accessibility.ts"
import { buttonAccessibility } from "../components/button/button.accessibility.tsx"
import { buttonGuidelines } from "../components/button/button.guidelines.tsx"
import { buttonSpecification } from "../components/button/button.specifications.tsx"
import type { Guidelines } from "../components/guideline.ts"
import { listAccessibility } from "../components/list/list.accessibility.tsx"
import { listGuidelines } from "../components/list/list.guidelines.tsx"
import { listSpecification } from "../components/list/list.specifications.tsx"
import type { Specification } from "../components/specification.ts"

/** What each component has written for its Specifications, Guidelines and Accessibility tabs, by item name. */
export const sectionContent: Readonly<
  Partial<
    Record<
      string,
      {
        specifications?: Specification
        guidelines?: Guidelines
        accessibility?: Accessibility
      }
    >
  >
> = {
  button: {
    specifications: buttonSpecification,
    guidelines: buttonGuidelines,
    accessibility: buttonAccessibility,
  },
  list: {
    specifications: listSpecification,
    guidelines: listGuidelines,
    accessibility: listAccessibility,
  },
}
