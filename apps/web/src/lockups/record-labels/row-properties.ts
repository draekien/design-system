/** Each property a row can show besides its name, in the order the row draws them. */
export const rowProperties = [
  { value: "id", name: "ID" },
  { value: "owner", name: "Owner" },
  { value: "labels", name: "Labels" },
] as const

/** A record property a row can show besides its name. */
export type RowProperty = (typeof rowProperties)[number]["value"]

/** The properties each row shows until the caller changes them. */
export const defaultShown: ReadonlyArray<RowProperty> = ["id", "labels"]
