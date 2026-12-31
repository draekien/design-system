export function lockupMain(name: string): string | null {
  return name === "record-list" ? null : `lockups/${name}/${name}.tsx`
}
