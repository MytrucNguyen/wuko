import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock as WukoCodeBlock } from "@/registry/default/ui/code-block";

export const metadata = {
  title: "Code Block | Wuko",
};

const USAGE_SAMPLE = `import { CodeBlock } from "@/components/ui/code-block";

export function Example() {
  return (
    <CodeBlock label="terminal" code="npx shadcn@latest add @wuko/button" />
  );
}`;

const PROPS_ROWS = [
  {
    name: "code",
    type: "string",
    default: "—",
    description: (
      <>
        Required. The source text, and what the copy button copies.
      </>
    ),
  },
  {
    name: "label",
    type: "string",
    default: "\"code\"",
    description: (
      <>
        Header label: a filename or a language.
      </>
    ),
  },
  {
    name: "highlightedHtml",
    type: "string",
    default: "—",
    description: (
      <>
        Pre-highlighted markup from your own highlighter. Injected as HTML, so
        only pass markup you generated yourself.
      </>
    ),
  },
  {
    name: "collapsible",
    type: "boolean",
    default: "over 12 lines",
    description: (
      <>
        Collapse the block behind an expand button.
      </>
    ),
  },
  {
    name: "defaultExpanded",
    type: "boolean",
    default: "true unless collapsible",
    description: (
      <>
        Initial expanded state.
      </>
    ),
  },
];

function ExampleSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-card/40 p-12">
      {children}
    </div>
  );
}

export default function CodeBlockPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Code Block
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A code surface with a header label, a copy button, and optional
          collapse for long blocks. It is the block used throughout these
          docs, without the highlighter.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="code-block" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <WukoCodeBlock
          className="w-full max-w-md"
          label="terminal"
          code="npx shadcn@latest add @wuko/button"
        />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>div</code> attributes to the outer wrapper.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The copy and expand controls are real buttons with labels that
          update (<code>Copy code</code> becomes <code>Copied</code>).
        </li>
        <li>
          The expand button exposes <code>aria-expanded</code>.
        </li>
        <li>
          If the clipboard is unavailable the copy button does nothing; the
          text stays selectable.
        </li>
      </ul>

      <Pager
        prev={{ title: "Checkbox Cards", path: "/docs/components/checkbox-cards" }}
        next={{ title: "Collapsible", path: "/docs/components/collapsible" }}
      />
    </>
  );
}
