import type * as React from "react"

const pressDeadZone = 0.35

function pressOffset(position: number, size: number): number {
  const fromCentre = Math.max(-1, Math.min(1, (position / size) * 2 - 1))
  const pastDeadZone = Math.max(0, Math.abs(fromCentre) - pressDeadZone) / (1 - pressDeadZone)
  return Math.sign(fromCentre) * pastDeadZone
}

function growDisk(layer: Element, x: number, y: number, width: number, height: number): void {
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const disk = document.createElement("span")
  disk.dataset.slot = "press-disk"
  disk.style.left = `${x}px`
  disk.style.top = `${y}px`
  disk.style.width = disk.style.height = `${radius * 2}px`
  disk.addEventListener("animationend", () => {
    disk.dataset.grown = ""
  })
  for (const type of ["transitionend", "transitioncancel", "animationcancel"]) {
    disk.addEventListener(type, () => disk.remove())
  }
  layer.replaceChildren(disk)
}

function pressLayerOf(control: HTMLElement): Element | null {
  return control.querySelector(":scope > [data-slot=press-layer]")
}

function startPress(control: HTMLElement, point: { x: number; y: number } | null): void {
  if (control.hasAttribute("data-disabled")) {
    return
  }
  const width = control.offsetWidth || 1
  const height = control.offsetHeight || 1
  const { x, y } = point ?? { x: width / 2, y: height / 2 }
  control.style.setProperty("--press-x", String(pressOffset(x, width)))
  control.style.setProperty("--press-y", String(pressOffset(y, height)))
  control.dataset.pressing = ""
  const layer = pressLayerOf(control)
  if (layer !== null && getComputedStyle(layer).display !== "none") {
    growDisk(layer, x, y, width, height)
  }
}

function endPress({ currentTarget }: { currentTarget: HTMLElement }): void {
  delete currentTarget.dataset.pressing
}

function onNextRelease(
  control: HTMLElement,
  types: ReadonlyArray<"keyup" | "pointerup" | "pointercancel">,
  run: () => void,
  key?: string
): void {
  const listeners = new AbortController()
  const release = (event: Event): void => {
    if (key !== undefined && event instanceof KeyboardEvent && event.key !== key) {
      return
    }
    listeners.abort()
    run()
  }
  for (const type of types) {
    control.ownerDocument.addEventListener(type, release, {
      capture: true,
      signal: listeners.signal,
    })
  }
}

function pointIn(control: HTMLElement, event: React.PointerEvent): { x: number; y: number } {
  const bounds = control.getBoundingClientRect()
  return { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
}

/**
 * Lets go of a touch or pen on `onPointerDown`, so that lifting it off the control does not press
 * it. {@link pressFeedback} does this already; use it alone on a control that draws no press.
 */
export function releasePointer(event: React.PointerEvent<HTMLElement>): void {
  if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
    event.currentTarget.releasePointerCapture(event.pointerId)
  }
}

/**
 * Props that draw a press on the control they are spread on: an inset shadow that deepens towards
 * the pointer, and a disk that grows from it in a `<span data-slot="press-layer" aria-hidden="true">`
 * that is a direct child of the control. Enter and Space press it from the middle. They run no
 * action and hold no React state. `data-held` stays on the control from a pointer press until its
 * release, wherever that is, and `data-pressing` while the press is over it. A control marked `data-disabled` draws no press. Give the control
 * `position: relative` and `isolation: isolate`, and set `--press-disk` and `--press-disk-opacity`
 * on it to change the disk. Merge them with your own handlers through Base UI's `mergeProps`.
 */
export const pressFeedback = {
  "data-press": "",
  onPointerDown(event: React.PointerEvent<HTMLElement>): void {
    if (event.button !== 0) {
      return
    }
    const control = event.currentTarget
    releasePointer(event)
    control.dataset.held = ""
    onNextRelease(control, ["pointerup", "pointercancel"], () => {
      delete control.dataset.held
      endPress({ currentTarget: control })
    })
    startPress(control, pointIn(control, event))
  },
  onPointerEnter(event: React.PointerEvent<HTMLElement>): void {
    const control = event.currentTarget
    const held = control.dataset.held !== undefined && event.buttons % 2 === 1
    if (held && pressLayerOf(control) !== null) {
      startPress(control, pointIn(control, event))
    }
  },
  onKeyDown(event: React.KeyboardEvent<HTMLElement>): void {
    const activates =
      event.key === "Enter" || (event.key === " " && event.currentTarget.tagName !== "A")
    if (activates && !event.repeat) {
      const control = event.currentTarget
      startPress(control, null)
      onNextRelease(control, ["keyup"], () => endPress({ currentTarget: control }), event.key)
    }
  },
  onPointerUp: endPress,
  onPointerLeave: endPress,
  onPointerCancel: endPress,
  onBlur({ currentTarget }: { currentTarget: HTMLElement }): void {
    if (currentTarget.dataset.held === undefined) {
      endPress({ currentTarget })
    }
  },
}
