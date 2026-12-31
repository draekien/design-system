import { File02Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import {
  Card,
  CardDescription,
  CardFact,
  CardFacts,
  CardFooter,
  CardId,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { cn } from "@/lib/cn.ts"
import { pictureBase } from "../../lockups/profile-card/profile-people.ts"
import { Frame, Subject } from "./card-parts.specifications.tsx"

export function OneRecord(): React.ReactElement {
  return (
    <Frame>
      <Card>
        <Subject />
        <CardFacts>
          <CardFact label="Customer">Bluegum Health</CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function SeveralRecords(): React.ReactElement {
  return (
    <Frame>
      <Card>
        <Subject />
        <Subject record="INV-2042" name="Support plan" />
        <Subject record="INV-2043" name="Onboarding" />
      </Card>
    </Frame>
  )
}

export function Run({ gap }: { gap: "gap-related" | "gap-0" }): React.ReactElement {
  return (
    <Frame className={cn("flex flex-col", gap)}>
      <Card>
        <Subject />
      </Card>
      <Card>
        <Subject record="INV-2042" name="Support plan" />
      </Card>
    </Frame>
  )
}

export function Metric({ layout }: { layout: "row" | "labelled" }): React.ReactElement {
  return (
    <Frame>
      <Card>
        <CardSubject>
          <CardName>Overdue total</CardName>
        </CardSubject>
        <CardFacts layout={layout}>
          <CardFact label="October">A$8,400</CardFact>
          <CardFact label="September">A$6,200</CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function Person({ values }: { values: readonly [string, string] }): React.ReactElement {
  return (
    <Frame>
      <Card>
        <CardSubject>
          <Avatar>
            <AvatarFallback>PS</AvatarFallback>
          </Avatar>
          <CardName>Priya Shah</CardName>
        </CardSubject>
        <CardFacts layout="bullets">
          <CardFact label="Team" icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}>
            {values[0]}
          </CardFact>
          <CardFact
            label="Open records"
            icon={<HugeiconsIcon icon={File02Icon} strokeWidth={1.75} />}
          >
            {values[1]}
          </CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function PictureRun({ boxed }: { boxed: boolean }): React.ReactElement {
  return (
    <div className="grid w-full max-w-72 grid-cols-2 items-start gap-related">
      <Card>
        <CardSubject>
          <CardMedia kind="picture" src={`${pictureBase}cover-hills.svg`} />
          <CardId>INV-2041</CardId>
          <CardName>License</CardName>
        </CardSubject>
      </Card>
      <Card>
        <CardSubject>
          {boxed ? <CardMedia kind="missing" reason="No picture" /> : null}
          <CardId>INV-2042</CardId>
          <CardName>Support</CardName>
        </CardSubject>
      </Card>
    </div>
  )
}

export function PersonCard({ avatar }: { avatar: boolean }): React.ReactElement {
  return (
    <Frame className="max-w-52">
      <Card>
        <CardSubject>
          <CardMedia kind="generated" seed="usr_1000" />
          {avatar ? (
            <Avatar seed="usr_1000">
              <AvatarFallback>MO</AvatarFallback>
            </Avatar>
          ) : null}
          <CardName>Mira Okafor</CardName>
          <CardDescription>Security lead</CardDescription>
        </CardSubject>
      </Card>
    </Frame>
  )
}

export function Footed(): React.ReactElement {
  return (
    <Frame>
      <Card>
        <Subject />
        <CardFooter>Changed 2 hours ago</CardFooter>
      </Card>
    </Frame>
  )
}

export function Owner({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Frame>
      <Card>
        <Subject />
        <CardFacts>
          <CardFact label="Customer">Bluegum Health</CardFact>
          <CardFact label="Owner">{children}</CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function Described(): React.ReactElement {
  return (
    <Frame>
      <Card>
        <CardSubject>
          <CardName>Support plan</CardName>
          <CardDescription more="Renews every June.">Bluegum Health</CardDescription>
        </CardSubject>
      </Card>
    </Frame>
  )
}
