import type * as React from "react"
import {
  ListGroup,
  ListGroupAdd,
  ListGroupCount,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListRow,
  ListRowSelect,
} from "@/components/list.tsx"
import { RecordLink, State } from "./list-parts.specifications.tsx"

export function Group({
  name,
  fill,
  records,
  expanded = true,
  select = false,
  add = false,
  className,
  addClassName,
}: {
  name: string
  fill: "none" | "half" | "full"
  records: ReadonlyArray<readonly [id: string, name: string]>
  expanded?: boolean
  select?: boolean
  add?: boolean
  className?: string
  addClassName?: string
}): React.ReactElement {
  return (
    <ListGroup expanded={expanded}>
      <ListGroupHeader className={className}>
        {select ? <ListRowSelect label="Select group" shortcut="X" checked={false} /> : null}
        <ListGroupTrigger aria-expanded={expanded}>
          <ListGroupName>
            <State name={name} fill={fill} />
          </ListGroupName>
          <ListGroupCount>{records.length}</ListGroupCount>
        </ListGroupTrigger>
        {add ? <ListGroupAdd label="Add" className={addClassName} /> : null}
      </ListGroupHeader>
      <ListGroupRows>
        {records.map(([id, record]) => (
          <ListRow key={id}>
            <RecordLink code={id} name={record} />
          </ListRow>
        ))}
      </ListGroupRows>
    </ListGroup>
  )
}
