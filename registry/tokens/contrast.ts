/** An opaque colour as OKLCH lightness, chroma and hue. */
export type Oklch = readonly [lightness: number, chroma: number, hue: number]

type Theme = Readonly<Record<string, Oklch | null>>

/** Every custom property of the `:root` and `.dark` blocks in the generated token CSS; `null` for one that is not an opaque OKLCH colour. */
export function readThemes(css: string): { light: Theme; dark: Theme } {
  const read = (selector: string): Theme => {
    const start = css.indexOf(`${selector} {`)
    if (start === -1) {
      throw new Error(`The token CSS has no ${selector} block.`)
    }
    const body = css.slice(start, css.indexOf("}", start))
    return Object.fromEntries(
      Array.from(body.matchAll(/--([\w-]+):\s*([^;]+);/g), ([, name, value]) => {
        if (value === undefined) {
          throw new Error(`--${name} has no value.`)
        }
        const opaque = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value)
        return [
          name,
          opaque ? ([Number(opaque[1]), Number(opaque[2]), Number(opaque[3])] as const) : null,
        ]
      })
    )
  }
  const light = read(":root")
  return { light, dark: { ...light, ...read(".dark") } }
}

function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1)
}

function luminance([lightness, chroma, hue]: Oklch): number {
  const a = chroma * Math.cos((hue * Math.PI) / 180)
  const b = chroma * Math.sin((hue * Math.PI) / 180)
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  const red = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)
  const green = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)
  const blue = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/** The WCAG contrast ratio of two opaque colours, from 1 to 21. */
export function contrastRatio(first: Oklch, second: Oklch): number {
  const [a, b] = [luminance(first), luminance(second)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
