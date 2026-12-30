import type { Accessibility } from "../components/accessibility.ts"
import { avatarAccessibility } from "../components/avatar/avatar.accessibility.tsx"
import { avatarGuidelines } from "../components/avatar/avatar.guidelines.tsx"
import { avatarSpecification } from "../components/avatar/avatar.specifications.tsx"
import { bulletAccessibility } from "../components/bullet/bullet.accessibility.tsx"
import { bulletGuidelines } from "../components/bullet/bullet.guidelines.tsx"
import { bulletSpecification } from "../components/bullet/bullet.specifications.tsx"
import { buttonAccessibility } from "../components/button/button.accessibility.tsx"
import { buttonGuidelines } from "../components/button/button.guidelines.tsx"
import { buttonSpecification } from "../components/button/button.specifications.tsx"
import { cardAccessibility } from "../components/card/card.accessibility.tsx"
import { cardGuidelines } from "../components/card/card.guidelines.tsx"
import { cardSpecification } from "../components/card/card.specifications.tsx"
import { checkboxAccessibility } from "../components/checkbox/checkbox.accessibility.tsx"
import { checkboxGuidelines } from "../components/checkbox/checkbox.guidelines.tsx"
import { checkboxSpecification } from "../components/checkbox/checkbox.specifications.tsx"
import { chipAccessibility } from "../components/chip/chip.accessibility.tsx"
import { chipGuidelines } from "../components/chip/chip.guidelines.tsx"
import { chipSpecification } from "../components/chip/chip.specifications.tsx"
import { entityAccessibility } from "../components/entity/entity.accessibility.tsx"
import { entityGuidelines } from "../components/entity/entity.guidelines.tsx"
import { entitySpecification } from "../components/entity/entity.specifications.tsx"
import { figureAccessibility } from "../components/figure/figure.accessibility.tsx"
import { figureGuidelines } from "../components/figure/figure.guidelines.tsx"
import { figureSpecification } from "../components/figure/figure.specifications.tsx"
import type { Guidelines } from "../components/guideline.ts"
import { listAccessibility } from "../components/list/list.accessibility.tsx"
import { listGuidelines } from "../components/list/list.guidelines.tsx"
import { listSpecification } from "../components/list/list.specifications.tsx"
import { meterAccessibility } from "../components/meter/meter.accessibility.tsx"
import { meterGuidelines } from "../components/meter/meter.guidelines.tsx"
import { meterSpecification } from "../components/meter/meter.specifications.tsx"
import { previewCardAccessibility } from "../components/preview-card/preview-card.accessibility.tsx"
import { previewCardGuidelines } from "../components/preview-card/preview-card.guidelines.tsx"
import { previewCardSpecification } from "../components/preview-card/preview-card.specifications.tsx"
import { relativeTimeAccessibility } from "../components/relative-time/relative-time.accessibility.tsx"
import { relativeTimeGuidelines } from "../components/relative-time/relative-time.guidelines.tsx"
import { relativeTimeSpecification } from "../components/relative-time/relative-time.specifications.tsx"
import { selectionBarAccessibility } from "../components/selection-bar/selection-bar.accessibility.tsx"
import { selectionBarGuidelines } from "../components/selection-bar/selection-bar.guidelines.tsx"
import { selectionBarSpecification } from "../components/selection-bar/selection-bar.specifications.tsx"
import type { Specification } from "../components/specification.ts"
import { spinnerAccessibility } from "../components/spinner/spinner.accessibility.tsx"
import { spinnerGuidelines } from "../components/spinner/spinner.guidelines.tsx"
import { spinnerSpecification } from "../components/spinner/spinner.specifications.tsx"
import { statusAccessibility } from "../components/status/status.accessibility.tsx"
import { statusGuidelines } from "../components/status/status.guidelines.tsx"
import { statusSpecification } from "../components/status/status.specifications.tsx"
import { switchAccessibility } from "../components/switch/switch.accessibility.tsx"
import { switchGuidelines } from "../components/switch/switch.guidelines.tsx"
import { switchSpecification } from "../components/switch/switch.specifications.tsx"
import { tableAccessibility } from "../components/table/table.accessibility.tsx"
import { tableGuidelines } from "../components/table/table.guidelines.tsx"
import { tableSpecification } from "../components/table/table.specifications.tsx"
import { toastAccessibility } from "../components/toast/toast.accessibility.tsx"
import { toastGuidelines } from "../components/toast/toast.guidelines.tsx"
import { toastSpecification } from "../components/toast/toast.specifications.tsx"
import { tooltipAccessibility } from "../components/tooltip/tooltip.accessibility.tsx"
import { tooltipGuidelines } from "../components/tooltip/tooltip.guidelines.tsx"
import { tooltipSpecification } from "../components/tooltip/tooltip.specifications.tsx"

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
  bullet: {
    specifications: bulletSpecification,
    guidelines: bulletGuidelines,
    accessibility: bulletAccessibility,
  },
  entity: {
    specifications: entitySpecification,
    guidelines: entityGuidelines,
    accessibility: entityAccessibility,
  },
  figure: {
    specifications: figureSpecification,
    guidelines: figureGuidelines,
    accessibility: figureAccessibility,
  },
  meter: {
    specifications: meterSpecification,
    guidelines: meterGuidelines,
    accessibility: meterAccessibility,
  },
  "relative-time": {
    specifications: relativeTimeSpecification,
    guidelines: relativeTimeGuidelines,
    accessibility: relativeTimeAccessibility,
  },
  "preview-card": {
    specifications: previewCardSpecification,
    guidelines: previewCardGuidelines,
    accessibility: previewCardAccessibility,
  },
  tooltip: {
    specifications: tooltipSpecification,
    guidelines: tooltipGuidelines,
    accessibility: tooltipAccessibility,
  },
  card: {
    specifications: cardSpecification,
    guidelines: cardGuidelines,
    accessibility: cardAccessibility,
  },
  checkbox: {
    specifications: checkboxSpecification,
    guidelines: checkboxGuidelines,
    accessibility: checkboxAccessibility,
  },
  chip: {
    specifications: chipSpecification,
    guidelines: chipGuidelines,
    accessibility: chipAccessibility,
  },
  spinner: {
    specifications: spinnerSpecification,
    guidelines: spinnerGuidelines,
    accessibility: spinnerAccessibility,
  },
  switch: {
    specifications: switchSpecification,
    guidelines: switchGuidelines,
    accessibility: switchAccessibility,
  },
  toast: {
    specifications: toastSpecification,
    guidelines: toastGuidelines,
    accessibility: toastAccessibility,
  },
  "selection-bar": {
    specifications: selectionBarSpecification,
    guidelines: selectionBarGuidelines,
    accessibility: selectionBarAccessibility,
  },
}
