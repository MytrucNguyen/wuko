import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InfoCallout } from "@/components/docs/info-callout";
import { Pager } from "@/components/docs/pager";
import { getRegistryItemUrl } from "@/lib/registry/base-url";

export const metadata = {
  title: "Installation | Wuko",
};

const TOKENS_SNIPPET = `@import "tailwindcss";
@import "tw-animate-css";

:root {
  --wuko-bg: #0f172a;
  --wuko-card: #1e293b;
  --wuko-border: #334155;
  --wuko-heading: #e2e8f0;
  --wuko-text: #cbd5e1;
  --wuko-text-muted: #94a3b8;
  --wuko-accent: #5eead4;
  --wuko-accent-hover: #2dd4bf;
  --wuko-accent-active: #14b8a6;
  --wuko-danger: #e11d48;
  --wuko-danger-hover: #be123c;
  --wuko-danger-fg: #fb7185;
  --wuko-success-fg: #10b981;
  --wuko-warning-fg: #f59e0b;
  --wuko-gold: #d4a017;
  color-scheme: dark;
}

[data-theme="light"] {
  --wuko-bg: #f8fafc;
  --wuko-card: #ffffff;
  --wuko-border: #e2e8f0;
  --wuko-heading: #0f172a;
  --wuko-text: #475569;
  --wuko-text-muted: #64748b;
  --wuko-accent: #0f766e;
  --wuko-accent-hover: #115e59;
  --wuko-accent-active: #134e4a;
  --wuko-danger: #dc2626;
  --wuko-danger-hover: #b91c1c;
  --wuko-danger-fg: #b91c1c;
  --wuko-success-fg: #047857;
  --wuko-warning-fg: #92400e;
  --wuko-gold: #d4a017;
  color-scheme: light;
}

@theme inline {
  --color-wuko-bg: var(--wuko-bg);
  --color-wuko-card: var(--wuko-card);
  --color-wuko-border: var(--wuko-border);
  --color-wuko-heading: var(--wuko-heading);
  --color-wuko-text: var(--wuko-text);
  --color-wuko-text-muted: var(--wuko-text-muted);
  --color-wuko-accent: var(--wuko-accent);
  --color-wuko-accent-hover: var(--wuko-accent-hover);
  --color-wuko-accent-active: var(--wuko-accent-active);
  --color-wuko-danger: var(--wuko-danger);
  --color-wuko-danger-hover: var(--wuko-danger-hover);
  --color-wuko-danger-fg: var(--wuko-danger-fg);
  --color-wuko-success-fg: var(--wuko-success-fg);
  --color-wuko-warning-fg: var(--wuko-warning-fg);
  --color-wuko-gold: var(--wuko-gold);
}`;

const REGISTRY_SNIPPET = `{
  "registries": {
    "@wuko": "https://www.wuko.dev/r/{name}.json"
  }
}`;

export default function InstallationPage() {
  const installCommand = `npx shadcn@latest add ${getRegistryItemUrl("button")}`;

  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Getting Started
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Installation
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          One command adds a Wuko component to your project, along with the
          theme it needs. Components land in your codebase as source, ready
          to customize.
        </p>
      </header>

      <InfoCallout title="Prerequisites">
        Wuko requires <code>Tailwind v4</code> (the <code>@theme inline</code>{" "}
        pattern is v4-only) and <code>React 19+</code>. If your project is on
        Tailwind v3, migrate to v4 before continuing.
      </InfoCallout>

      <H2 id="add-a-component">1. Add a component</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        One command, from the root of your project:
      </p>
      <CodeBlock filename="terminal" lang="bash" code={installCommand} />
      <p className="mb-4 mt-4 text-[14px] leading-relaxed text-wuko-text">
        That is the whole setup. The command does three things:
      </p>
      <ul className="mb-4 mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Copies the component into <code>components/ui</code> and installs the
          packages it needs.
        </li>
        <li>
          Adds Wuko&apos;s theme and base styles to your stylesheet, the first
          time. Every component brings them along, so there is no separate
          Wuko setup step.
        </li>
        <li>
          Offers to create <code>components.json</code> if your project does
          not have one yet. Say yes.
        </li>
      </ul>
      <InfoCallout title="Why the command says shadcn">
        <code>shadcn</code> is the installer, the way <code>npm</code> is an
        installer. It copies Wuko&apos;s files into your project and then
        steps away. Nothing from shadcn/ui ends up in your app, and you do not
        install it as a dependency.
      </InfoCallout>

      <H2 id="shorter-commands">2. Optional: shorter commands</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        To write <code>@wuko/button</code> instead of the full address, add
        Wuko to the <code>registries</code> in your{" "}
        <code>components.json</code>:
      </p>
      <CodeBlock
        filename="components.json"
        lang="json"
        code={REGISTRY_SNIPPET}
      />
      <CodeBlock
        filename="terminal"
        lang="bash"
        code="npx shadcn@latest add @wuko/button @wuko/input @wuko/card"
      />

      <H2 id="set-up-tokens">Doing it by hand</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        If you would rather not use the CLI, copy a component from the Manual
        tab on its page and paste the block below into your{" "}
        <code>app/globals.css</code>. It is what the theme installs.
      </p>
      <CodeBlock
        filename="app/globals.css"
        lang="css"
        code={TOKENS_SNIPPET}
      />
      <p className="mt-3 text-[13px] leading-relaxed text-wuko-text-muted">
        <code>tw-animate-css</code> drives the open and close animations on
        menus and dialogs. The CLI adds it when it creates{" "}
        <code>components.json</code>; by hand, install it and keep the import
        above.
      </p>

      <H2 id="verify-theming">3. Check the theme</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The component lands at <code>components/ui/button.tsx</code>{" "}
        (per your <code>components.json</code> aliases). To verify the role
        tokens flip correctly, set{" "}
        <code>{'<html data-theme="light">'}</code> in your dev tools or your
        layout. The component will switch to light values automatically.
      </p>
      <InfoCallout>
        Build a real theme toggle later, or copy Wuko&apos;s pattern from{" "}
        <code>THEMING.md</code>. The tokens you just installed are designed to
        respond to <code>data-theme</code> changes without component-side code.
      </InfoCallout>

      <Pager next={{ title: "Quick Start", path: "/docs/quick-start" }} />
    </>
  );
}
