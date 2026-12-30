import type { Accessibility } from "../components/accessibility.ts"
import { avatarAccessibility } from "../components/avatar/avatar.accessibility.tsx"
import { avatarGuidelines } from "../components/avatar/avatar.guidelines.tsx"
import { avatarSpecification } from "../components/avatar/avatar.specifications.tsx"
import { buttonAccessibility } from "../components/button/button.accessibility.tsx"
import { buttonGuidelines } from "../components/button/button.guidelines.tsx"
import { buttonSpecification } from "../components/button/button.specifications.tsx"
import type { Guidelines } from "../components/guideline.ts"
import { listAccessibility } from "../components/list/list.accessibility.tsx"
import { listGuidelines } from "../components/list/list.guidelines.tsx"
import { listSpecification } from "../components/list/list.specifications.tsx"
import type { Specification } from "../components/specification.ts"
import { statusAccessibility } from "../components/status/status.accessibility.tsx"
import { statusGuidelines } from "../components/status/status.guidelines.tsx"
import { statusSpecification } from "../components/status/status.specifications.tsx"
import { tableAccessibility } from "../components/table/table.accessibility.tsx"
import { tableGuidelines } from "../components/table/table.guidelines.tsx"
import { tableSpecification } from "../components/table/table.specifications.tsx"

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
  table: {
    specifications: tableSpecification,
    guidelines: tableGuidelines,
    accessibility: tableAccessibility,
  },
  status: {
    specifications: statusSpecification,
    guidelines: statusGuidelines,
    accessibility: statusAccessibility,
  },
  avatar: {
    specifications: avatarSpecification,
    guidelines: avatarGuidelines,
    accessibility: avatarAccessibility,
  },
}
