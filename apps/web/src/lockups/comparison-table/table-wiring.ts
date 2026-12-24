import { type UseExpansionOptions, useExpansion } from "@/hooks/use-expansion.ts"
import { type UsePeekOptions, usePeek } from "@/hooks/use-peek.ts"
import { type Selection, type UseSelectionOptions, useSelection } from "@/hooks/use-selection.ts"
import { type SortState, type UseSortOptions, useSort } from "@/hooks/use-sort.ts"
import { type Treegrid, useTreegrid } from "@/hooks/use-treegrid.ts"

export type TableWiring = {
  grid: Treegrid
  selection: Selection
  sort: SortState
}

export function useTableWiring({
  isSelectable,
  selectableValues,
  ...options
}: { isSelectable: boolean; selectableValues?: ReadonlyArray<string> } & UseSelectionOptions &
  UseExpansionOptions &
  UsePeekOptions &
  UseSortOptions): TableWiring {
  const selection = useSelection(options)
  const expansion = useExpansion(options)
  const peek = usePeek(options)
  const sort = useSort(options)
  const grid = useTreegrid({
    selection: isSelectable ? selection : undefined,
    expansion,
    peek,
    selectableValues,
  })
  return { grid, selection, sort }
}
