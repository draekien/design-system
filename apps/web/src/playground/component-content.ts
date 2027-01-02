import type { Accessibility } from "../item-docs/accessibility.ts"
import { avatarAccessibility } from "../item-docs/avatar/avatar.accessibility.tsx"
import { avatarGuidelines } from "../item-docs/avatar/avatar.guidelines.tsx"
import { avatarSpecification } from "../item-docs/avatar/avatar.specifications.tsx"
import { buttonAccessibility } from "../item-docs/button/button.accessibility.tsx"
import { buttonGuidelines } from "../item-docs/button/button.guidelines.tsx"
import { buttonSpecification } from "../item-docs/button/button.specifications.tsx"
import { cardAccessibility } from "../item-docs/card/card.accessibility.tsx"
import { cardGuidelines } from "../item-docs/card/card.guidelines.tsx"
import { cardSpecification } from "../item-docs/card/card.specifications.tsx"
import { checkboxAccessibility } from "../item-docs/checkbox/checkbox.accessibility.tsx"
import { checkboxGuidelines } from "../item-docs/checkbox/checkbox.guidelines.tsx"
import { checkboxSpecification } from "../item-docs/checkbox/checkbox.specifications.tsx"
import { chipAccessibility } from "../item-docs/chip/chip.accessibility.tsx"
import { chipGuidelines } from "../item-docs/chip/chip.guidelines.tsx"
import { chipSpecification } from "../item-docs/chip/chip.specifications.tsx"
import { entityAccessibility } from "../item-docs/entity/entity.accessibility.tsx"
import { entityGuidelines } from "../item-docs/entity/entity.guidelines.tsx"
import { entitySpecification } from "../item-docs/entity/entity.specifications.tsx"
import { figureAccessibility } from "../item-docs/figure/figure.accessibility.tsx"
import { figureGuidelines } from "../item-docs/figure/figure.guidelines.tsx"
import { figureSpecification } from "../item-docs/figure/figure.specifications.tsx"
import type { Guidelines } from "../item-docs/guideline.ts"
import { inlineItemAccessibility } from "../item-docs/inline-item/inline-item.accessibility.tsx"
import { inlineItemGuidelines } from "../item-docs/inline-item/inline-item.guidelines.tsx"
import { inlineItemSpecification } from "../item-docs/inline-item/inline-item.specifications.tsx"
import { kbdAccessibility } from "../item-docs/kbd/kbd.accessibility.tsx"
import { kbdGuidelines } from "../item-docs/kbd/kbd.guidelines.tsx"
import { kbdSpecification } from "../item-docs/kbd/kbd.specifications.tsx"
import { labelAccessibility } from "../item-docs/label/label.accessibility.tsx"
import { labelGuidelines } from "../item-docs/label/label.guidelines.tsx"
import { labelSpecification } from "../item-docs/label/label.specifications.tsx"
import { listAccessibility } from "../item-docs/list/list.accessibility.tsx"
import { listGuidelines } from "../item-docs/list/list.guidelines.tsx"
import { listSpecification } from "../item-docs/list/list.specifications.tsx"
import { menuAccessibility } from "../item-docs/menu/menu.accessibility.tsx"
import { menuGuidelines } from "../item-docs/menu/menu.guidelines.tsx"
import { menuSpecification } from "../item-docs/menu/menu.specifications.tsx"
import { meterAccessibility } from "../item-docs/meter/meter.accessibility.tsx"
import { meterGuidelines } from "../item-docs/meter/meter.guidelines.tsx"
import { meterSpecification } from "../item-docs/meter/meter.specifications.tsx"
import { popoverAccessibility } from "../item-docs/popover/popover.accessibility.tsx"
import { popoverGuidelines } from "../item-docs/popover/popover.guidelines.tsx"
import { popoverSpecification } from "../item-docs/popover/popover.specifications.tsx"
import { previewCardAccessibility } from "../item-docs/preview-card/preview-card.accessibility.tsx"
import { previewCardGuidelines } from "../item-docs/preview-card/preview-card.guidelines.tsx"
import { previewCardSpecification } from "../item-docs/preview-card/preview-card.specifications.tsx"
import { relativeTimeAccessibility } from "../item-docs/relative-time/relative-time.accessibility.tsx"
import { relativeTimeGuidelines } from "../item-docs/relative-time/relative-time.guidelines.tsx"
import { relativeTimeSpecification } from "../item-docs/relative-time/relative-time.specifications.tsx"
import { selectionBarAccessibility } from "../item-docs/selection-bar/selection-bar.accessibility.tsx"
import { selectionBarGuidelines } from "../item-docs/selection-bar/selection-bar.guidelines.tsx"
import { selectionBarSpecification } from "../item-docs/selection-bar/selection-bar.specifications.tsx"
import { separatorAccessibility } from "../item-docs/separator/separator.accessibility.tsx"
import { separatorGuidelines } from "../item-docs/separator/separator.guidelines.tsx"
import { separatorSpecification } from "../item-docs/separator/separator.specifications.tsx"
import type { Specification } from "../item-docs/specification.ts"
import { spinnerAccessibility } from "../item-docs/spinner/spinner.accessibility.tsx"
import { spinnerGuidelines } from "../item-docs/spinner/spinner.guidelines.tsx"
import { spinnerSpecification } from "../item-docs/spinner/spinner.specifications.tsx"
import { switchAccessibility } from "../item-docs/switch/switch.accessibility.tsx"
import { switchGuidelines } from "../item-docs/switch/switch.guidelines.tsx"
import { switchSpecification } from "../item-docs/switch/switch.specifications.tsx"
import { tableAccessibility } from "../item-docs/table/table.accessibility.tsx"
import { tableGuidelines } from "../item-docs/table/table.guidelines.tsx"
import { tableSpecification } from "../item-docs/table/table.specifications.tsx"
import { tabsAccessibility } from "../item-docs/tabs/tabs.accessibility.tsx"
import { tabsGuidelines } from "../item-docs/tabs/tabs.guidelines.tsx"
import { tabsSpecification } from "../item-docs/tabs/tabs.specifications.tsx"
import { toastAccessibility } from "../item-docs/toast/toast.accessibility.tsx"
import { toastGuidelines } from "../item-docs/toast/toast.guidelines.tsx"
import { toastSpecification } from "../item-docs/toast/toast.specifications.tsx"
import { toggleAccessibility } from "../item-docs/toggle/toggle.accessibility.tsx"
import { toggleGuidelines } from "../item-docs/toggle/toggle.guidelines.tsx"
import { toggleSpecification } from "../item-docs/toggle/toggle.specifications.tsx"
import { toggleGroupAccessibility } from "../item-docs/toggle-group/toggle-group.accessibility.tsx"
import { toggleGroupGuidelines } from "../item-docs/toggle-group/toggle-group.guidelines.tsx"
import { toggleGroupSpecification } from "../item-docs/toggle-group/toggle-group.specifications.tsx"
import { tooltipAccessibility } from "../item-docs/tooltip/tooltip.accessibility.tsx"
import { tooltipGuidelines } from "../item-docs/tooltip/tooltip.guidelines.tsx"
import { tooltipSpecification } from "../item-docs/tooltip/tooltip.specifications.tsx"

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
  avatar: {
    specifications: avatarSpecification,
    guidelines: avatarGuidelines,
    accessibility: avatarAccessibility,
  },
  "inline-item": {
    specifications: inlineItemSpecification,
    guidelines: inlineItemGuidelines,
    accessibility: inlineItemAccessibility,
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
  popover: {
    specifications: popoverSpecification,
    guidelines: popoverGuidelines,
    accessibility: popoverAccessibility,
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
  tabs: {
    specifications: tabsSpecification,
    guidelines: tabsGuidelines,
    accessibility: tabsAccessibility,
  },
  kbd: {
    specifications: kbdSpecification,
    guidelines: kbdGuidelines,
    accessibility: kbdAccessibility,
  },
  label: {
    specifications: labelSpecification,
    guidelines: labelGuidelines,
    accessibility: labelAccessibility,
  },
  separator: {
    specifications: separatorSpecification,
    guidelines: separatorGuidelines,
    accessibility: separatorAccessibility,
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
  toggle: {
    specifications: toggleSpecification,
    guidelines: toggleGuidelines,
    accessibility: toggleAccessibility,
  },
  menu: {
    specifications: menuSpecification,
    guidelines: menuGuidelines,
    accessibility: menuAccessibility,
  },
  "toggle-group": {
    specifications: toggleGroupSpecification,
    guidelines: toggleGroupGuidelines,
    accessibility: toggleGroupAccessibility,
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
