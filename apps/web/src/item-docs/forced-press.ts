import type * as React from "react"

/** Deepens a control's press shadow at its end edge, for a specimen with `data-pressing`. */
export const pressedNearEnd: React.CSSProperties & Record<"--press-x" | "--press-y", number> = {
  "--press-x": 0.8,
  "--press-y": 0,
}

/** Draws a grown press disk in a control's press layer, for a specimen. */
export function drawSettledDisk(control: HTMLElement | null): void {
  const disk = document.createElement("span")
  disk.dataset.slot = "press-disk"
  Object.assign(disk.style, { left: "90%", top: "50%", width: "220%", aspectRatio: "1" })
  control?.querySelector("[data-slot=press-layer]")?.replaceChildren(disk)
}
