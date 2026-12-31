import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { DataSourceControls, PartsControls } from "../../playground/data-controls.tsx"
import { LockupPage } from "../../playground/lockup-page.tsx"
import { ControlGroup } from "../../playground/playground-controls.tsx"
import {
  hiddenParts,
  type ListPart,
  listParts,
  type PlaygroundSearch,
  toggledParts,
} from "../../playground/playground-search.ts"
import { recordListLockup } from "../lockups.ts"
import { datasetParts, recordsDataset } from "../shared/datasets.tsx"
import { listCode, listStatesCode } from "./list-code.ts"
import { RecordListConstellation } from "./record-list.canvas.tsx"
import { recordListLockupDocs } from "./record-list.docs.ts"
import { recordListRules } from "./record-list.rules.ts"

const route = getRouteApi("/playground/lockups/record-list")

function useSetSearch() {
  const navigate = route.useNavigate()
  return (patch: Partial<PlaygroundSearch>) =>
    void navigate({
      search: (previous) => ({ ...previous, ...patch }),
      replace: true,
      resetScroll: false,
    })
}

export function RecordListPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
  const setSearch = useSetSearch()
  const hidden = hiddenParts(search.hide, listParts)
  const lockupCode = listCode(recordsDataset, hidden)
  const statesCode = listStatesCode(recordsDataset, hidden, search.state)

  return (
    <LockupPage
      lockup={recordListLockup}
      canvas="/canvas/lockups/record-list"
      search={search}
      lockupCode={{ code: lockupCode, fileName: `${recordsDataset.noun}.tsx` }}
      statesCode={{
        code: statesCode,
        fileName:
          search.state === "loading"
            ? `${recordsDataset.noun}-loading.tsx`
            : `${recordsDataset.item}-row-states.tsx`,
      }}
      constellation={<RecordListConstellation options={search} />}
      docs={recordListLockupDocs}
      rules={recordListRules}
      controls={<CanvasControls search={search} hidden={hidden} />}
      onSearchChange={setSearch}
    />
  )
}

function CanvasControls({
  search,
  hidden,
}: {
  search: PlaygroundSearch
  hidden: ReadonlySet<ListPart>
}) {
  const setSearch = useSetSearch()
  const parts = datasetParts(recordsDataset)

  function handleTogglePart(part: ListPart) {
    setSearch({ hide: [...toggledParts(listParts, hidden, part)] })
  }

  return (
    <>
      <ControlGroup
        label="Data"
        hint={
          search.data === "random"
            ? `The same seed always generates the same ${recordsDataset.noun}, so a copied link shows what you see.`
            : recordsDataset.sampleHint
        }
      >
        <DataSourceControls search={search} onSearchChange={setSearch} />
      </ControlGroup>

      <ControlGroup
        label="Parts"
        hint="ListRowLink, ListRowSubject and ListRowName are required. The code follows these choices."
      >
        <PartsControls parts={parts} hidden={hidden} onToggle={handleTogglePart} />
      </ControlGroup>
    </>
  )
}
