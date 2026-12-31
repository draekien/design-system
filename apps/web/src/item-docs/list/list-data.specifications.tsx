export const revealed =
  "[&_[data-list-row-action]]:opacity-100 [&_[data-slot=list-row-peek]]:visible [&_[data-slot=list-row-select]]:visible"

export const invoices = [
  { id: "INV-2041", name: "Harbour Print", state: "Overdue", due: 12_840, paid: 5_136 },
  { id: "INV-2042", name: "Northside", state: "Sent", due: 90, paid: 0 },
] as const
