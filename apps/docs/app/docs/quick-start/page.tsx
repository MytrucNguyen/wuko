import { getRegistryItemUrl } from "@/lib/registry/base-url";
import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { Pager } from "@/components/docs/pager";
import { Avatar } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import { Card } from "@/registry/default/ui/card";
import { Input } from "@/registry/default/ui/input";

export const metadata = {
  title: "Quick Start | Wuko",
};


const PROFILE_CARD_SAMPLE = `import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ProfileCard() {
  return (
    <Card className="max-w-sm">
      <div className="flex items-center gap-3">
        <Avatar fallback="W" status="online" />
        <div>
          <div className="font-semibold">Wuko Kitsune</div>
          <div className="text-sm opacity-60">wuko@wuko.dev</div>
        </div>
      </div>
      <Input
        label="Display name"
        defaultValue="Wuko Kitsune"
        className="mt-4"
      />
      <Button variant="primary" className="mt-4">
        Save changes
      </Button>
    </Card>
  );
}`;

export default function QuickStartPage() {
  const installCommand = `npx shadcn@latest add ${["card", "avatar", "input", "button"]
    .map((name) => getRegistryItemUrl(name))
    .join(" \\\n  ")}`;

  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Getting Started
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Quick Start
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Build a profile card in two minutes, composing Wuko&apos;s
          primitives the way they&apos;re meant to be composed.
        </p>
      </header>

      <H2 id="install">Install the pieces</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Add the four components this example uses. The theme and base
        styles come with them.
      </p>
      <CodeBlock filename="terminal" lang="bash" code={installCommand} />

      <H2 id="example">A profile card, end to end</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        A <code>Card</code> wrapping an <code>Avatar</code> with identity, an{" "}
        <code>Input</code> for the editable field, and a primary{" "}
        <code>Button</code> to commit the change.
      </p>
      <div className="mb-3 flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-card/40 p-8 sm:p-12">
        <Card className="w-full max-w-sm">
          <div className="flex items-center gap-3">
            <Avatar fallback="W" status="online" />
            <div>
              <div className="font-semibold">Wuko Kitsune</div>
              <div className="text-sm opacity-60">wuko@wuko.dev</div>
            </div>
          </div>
          <Input
            label="Display name"
            defaultValue="Wuko Kitsune"
            className="mt-4"
          />
          <Button variant="primary" className="mt-4">
            Save changes
          </Button>
        </Card>
      </div>
      <CodeBlock
        filename="components/profile-card.tsx"
        lang="tsx"
        code={PROFILE_CARD_SAMPLE}
      />

<H2 id="next">Where to go next</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Building a form? <code>Field</code> gives Select, Checkbox, Toggle
          and Combobox the same label, hint and error wiring that{" "}
          <code>Input</code> and <code>Textarea</code> have built in.
        </li>
        <li>
          Confirm the save with a <code>Toast</code>: render{" "}
          <code>Toaster</code> once in your layout, then call{" "}
          <code>toast.success()</code> from the button handler.
        </li>
        <li>
          Need an overlay? <code>Modal</code> for a quick confirmation,{" "}
          <code>Dialog</code> when you need to compose it yourself,{" "}
          <code>Sheet</code> for a side panel.
        </li>
      </ul>

      <Pager
        prev={{ title: "Installation", path: "/docs/installation" }}
        next={{ title: "Brand", path: "/docs/brand" }}
      />
    </>
  );
}
