const exceptions: Readonly<Partial<Record<string, string | null>>> = {
  "comparison-table": "lockups/comparison-table/table-lockup.tsx",
  "record-labels": "lockups/record-labels/label-list.tsx",
  "record-list": null,
}

export function lockupMain(name: string): string | null {
  const exception = exceptions[name]
  return exception === undefined ? `lockups/${name}/${name}.tsx` : exception
}
