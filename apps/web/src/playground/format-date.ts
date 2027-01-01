const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium", timeZone: "UTC" })

export function formatDate(date: string): string {
  return dateFormat.format(new Date(date))
}
