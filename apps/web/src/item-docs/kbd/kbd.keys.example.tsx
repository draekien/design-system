import type * as React from "react"
import {
  Kbd,
  KbdArrowDown,
  KbdArrowLeft,
  KbdArrowRight,
  KbdArrowUp,
  KbdCommand,
  KbdControl,
  KbdGroup,
  KbdOption,
  KbdReturn,
  KbdShift,
} from "@/components/kbd.tsx"

export function KbdKeys(): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-section">
      <Kbd>X</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd label="Up arrow">
        <KbdArrowUp />
      </Kbd>
      <Kbd label="Down arrow">
        <KbdArrowDown />
      </Kbd>
      <Kbd label="Left arrow">
        <KbdArrowLeft />
      </Kbd>
      <Kbd label="Right arrow">
        <KbdArrowRight />
      </Kbd>
      <KbdGroup>
        <Kbd label="Command">
          <KbdCommand />
        </Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd label="Shift">
          <KbdShift />
        </Kbd>
        <Kbd label="Return">
          <KbdReturn />
        </Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd label="Control">
          <KbdControl />
        </Kbd>
        <Kbd label="Option">
          <KbdOption />
        </Kbd>
        <Kbd>T</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>Space</Kbd>
      </KbdGroup>
    </div>
  )
}
