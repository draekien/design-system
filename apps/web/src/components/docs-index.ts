import { avatarDocs } from "./avatar/avatar.docs.ts"
import { bulletDocs } from "./bullet/bullet.docs.ts"
import { buttonDocs } from "./button/button.docs.ts"
import { cardDocs } from "./card/card.docs.ts"
import { checkboxDocs } from "./checkbox/checkbox.docs.ts"
import { chipDocs } from "./chip/chip.docs.ts"
import { cnDocs } from "./cn/cn.docs.ts"
import { entityDocs } from "./entity/entity.docs.ts"
import { figureDocs } from "./figure/figure.docs.ts"
import { generatedArtDocs } from "./generated-art/generated-art.docs.ts"
import type { ItemDocs } from "./item-docs.ts"
import { listDocs } from "./list/list.docs.ts"
import { meterDocs } from "./meter/meter.docs.ts"
import { previewCardDocs } from "./preview-card/preview-card.docs.ts"
import { relativeTimeDocs } from "./relative-time/relative-time.docs.ts"
import { spinnerDocs } from "./spinner/spinner.docs.ts"
import { statusDocs } from "./status/status.docs.ts"
import { switchDocs } from "./switch/switch.docs.ts"
import { tableDocs } from "./table/table.docs.ts"
import { toastDocs } from "./toast/toast.docs.ts"

export const itemDocs: Readonly<Record<string, ItemDocs>> = {
  avatar: avatarDocs,
  bullet: bulletDocs,
  button: buttonDocs,
  card: cardDocs,
  checkbox: checkboxDocs,
  chip: chipDocs,
  cn: cnDocs,
  entity: entityDocs,
  figure: figureDocs,
  "generated-art": generatedArtDocs,
  meter: meterDocs,
  "preview-card": previewCardDocs,
  list: listDocs,
  "relative-time": relativeTimeDocs,
  spinner: spinnerDocs,
  status: statusDocs,
  switch: switchDocs,
  table: tableDocs,
  toast: toastDocs,
}
export function requireItemDocs(name: string): ItemDocs {
  const docs = itemDocs[name]
  if (docs === undefined) {
    throw new Error(`No docs for ${name}; add them to itemDocs in components/docs-index.ts.`)
  }
  return docs
}
