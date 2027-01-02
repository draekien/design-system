import { avatarDocs } from "./avatar/avatar.docs.ts"
import { buttonDocs } from "./button/button.docs.ts"
import { cardDocs } from "./card/card.docs.ts"
import { checkboxDocs } from "./checkbox/checkbox.docs.ts"
import { chipDocs } from "./chip/chip.docs.ts"
import { cnDocs } from "./cn/cn.docs.ts"
import { entityDocs } from "./entity/entity.docs.ts"
import { figureDocs } from "./figure/figure.docs.ts"
import { generatedArtDocs } from "./generated-art/generated-art.docs.ts"
import { inlineItemDocs } from "./inline-item/inline-item.docs.ts"
import type { ItemDocs } from "./item-docs.ts"
import { kbdDocs } from "./kbd/kbd.docs.ts"
import { labelDocs } from "./label/label.docs.ts"
import { listDocs } from "./list/list.docs.ts"
import { menuDocs } from "./menu/menu.docs.ts"
import { meterDocs } from "./meter/meter.docs.ts"
import { popoverDocs } from "./popover/popover.docs.ts"
import { pressFeedbackDocs } from "./press-feedback/press-feedback.docs.ts"
import { previewCardDocs } from "./preview-card/preview-card.docs.ts"
import { relativeTimeDocs } from "./relative-time/relative-time.docs.ts"
import { selectionBarDocs } from "./selection-bar/selection-bar.docs.ts"
import { separatorDocs } from "./separator/separator.docs.ts"
import { spinnerDocs } from "./spinner/spinner.docs.ts"
import { switchDocs } from "./switch/switch.docs.ts"
import { tableDocs } from "./table/table.docs.ts"
import { tabsDocs } from "./tabs/tabs.docs.ts"
import { toastDocs } from "./toast/toast.docs.ts"
import { toggleDocs } from "./toggle/toggle.docs.ts"
import { toggleGroupDocs } from "./toggle-group/toggle-group.docs.ts"
import { tooltipDocs } from "./tooltip/tooltip.docs.ts"
import { useConfirmActionDocs } from "./use-confirm-action/use-confirm-action.docs.ts"
import { useControllableStateDocs } from "./use-controllable-state/use-controllable-state.docs.ts"
import { useExpansionDocs } from "./use-expansion/use-expansion.docs.ts"
import { useHoldActionDocs } from "./use-hold-action/use-hold-action.docs.ts"
import { useKeyBindingsDocs } from "./use-key-bindings/use-key-bindings.docs.ts"
import { useKeyPressDocs } from "./use-key-press/use-key-press.docs.ts"
import { useListDocs } from "./use-list/use-list.docs.ts"
import { usePeekDocs } from "./use-peek/use-peek.docs.ts"
import { useRichTooltipDocs } from "./use-rich-tooltip/use-rich-tooltip.docs.ts"
import { useRovingFocusDocs } from "./use-roving-focus/use-roving-focus.docs.ts"
import { useSelectionDocs } from "./use-selection/use-selection.docs.ts"
import { useSortDocs } from "./use-sort/use-sort.docs.ts"
import { useStoreDocs } from "./use-store/use-store.docs.ts"
import { useTreegridDocs } from "./use-treegrid/use-treegrid.docs.ts"
import { useTruncatedTooltipDocs } from "./use-truncated-tooltip/use-truncated-tooltip.docs.ts"

export const itemDocs: Readonly<Record<string, ItemDocs>> = {
  avatar: avatarDocs,
  "inline-item": inlineItemDocs,
  button: buttonDocs,
  card: cardDocs,
  checkbox: checkboxDocs,
  chip: chipDocs,
  cn: cnDocs,
  entity: entityDocs,
  figure: figureDocs,
  "generated-art": generatedArtDocs,
  kbd: kbdDocs,
  label: labelDocs,
  separator: separatorDocs,
  toggle: toggleDocs,
  "toggle-group": toggleGroupDocs,
  tabs: tabsDocs,
  "press-feedback": pressFeedbackDocs,
  menu: menuDocs,
  meter: meterDocs,
  popover: popoverDocs,
  "preview-card": previewCardDocs,
  list: listDocs,
  "relative-time": relativeTimeDocs,
  "selection-bar": selectionBarDocs,
  spinner: spinnerDocs,
  switch: switchDocs,
  table: tableDocs,
  toast: toastDocs,
  tooltip: tooltipDocs,
  "use-confirm-action": useConfirmActionDocs,
  "use-hold-action": useHoldActionDocs,
  "use-rich-tooltip": useRichTooltipDocs,
  "use-truncated-tooltip": useTruncatedTooltipDocs,
  "use-key-bindings": useKeyBindingsDocs,
  "use-key-press": useKeyPressDocs,
  "use-list": useListDocs,
  "use-treegrid": useTreegridDocs,
  "use-roving-focus": useRovingFocusDocs,
  "use-sort": useSortDocs,
  "use-peek": usePeekDocs,
  "use-expansion": useExpansionDocs,
  "use-selection": useSelectionDocs,
  "use-controllable-state": useControllableStateDocs,
  "use-store": useStoreDocs,
}
export function requireItemDocs(name: string): ItemDocs {
  const docs = itemDocs[name]
  if (docs === undefined) {
    throw new Error(`No docs for ${name}; add them to itemDocs in item-docs/docs-index.ts.`)
  }
  return docs
}
