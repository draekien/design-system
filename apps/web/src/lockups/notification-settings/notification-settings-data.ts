/** Why a setting the workspace admin turned off cannot change. */
export const lockedReason = "Your admin turned this off for the workspace."

/** Why a save failed, as the error toast's description says it. */
export const failedReason = "The connection dropped."

/** The error toast's title for a save that failed and set the switch back, read as the heading "Email me when" plus the setting's label. */
export function failedTitle(recordId: string, label: string, checked: boolean): string {
  return `Couldn't turn ${checked ? "on" : "off"} emails for ${recordId} when ${label.charAt(0).toLowerCase()}${label.slice(1)}`
}
