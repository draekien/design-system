import { useControllableState } from "@/hooks/use-controllable-state"

export type SortDirection = "ascending" | "descending"

/** The column a collection is sorted by, and in which direction. */
export type Sort = { column: string; direction: SortDirection }

/** Options for {@link useSort}. */
export type UseSortOptions = {
  /** Pass with `onSortChange` to control the sort. */
  sort?: Sort | null | undefined
  defaultSort?: Sort | null | undefined
  onSortChange?: ((sort: Sort) => void) | undefined
}

/** What {@link useSort} returns. */
export type SortState = {
  /** The current sort, or `null` before the first `sortBy`. */
  sort: Sort | null
  /** Sorts ascending by `column`, or flips the direction when `column` is already sorted ascending. */
  sortBy: (column: string) => void
  /** Props for the header cell of `column`: `aria-sort` while it is the sorted column. */
  getHeaderProps: (column: string) => { "aria-sort"?: SortDirection }
  /** Props for the button that sorts by `column`. */
  getButtonProps: (column: string) => { onClick: () => void }
}

/** Holds which column a collection is sorted by. It never sorts the rows; sort them yourself. */
export function useSort({
  sort: sortProp,
  defaultSort = null,
  onSortChange,
}: UseSortOptions = {}): SortState {
  const [sort, setSort] = useControllableState<Sort | null>({
    value: sortProp,
    defaultValue: defaultSort,
    onChange: (next) => {
      if (next !== null) {
        onSortChange?.(next)
      }
    },
  })

  function sortBy(column: string) {
    setSort((previous) => ({
      column,
      direction:
        previous?.column === column && previous.direction === "ascending"
          ? "descending"
          : "ascending",
    }))
  }

  return {
    sort,
    sortBy,
    getHeaderProps: (column) => (sort?.column === column ? { "aria-sort": sort.direction } : {}),
    getButtonProps: (column) => ({ onClick: () => sortBy(column) }),
  }
}
