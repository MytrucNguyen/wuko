import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Kbd } from "@/registry/default/ui/kbd";

export const metadata = {
  title: "Kbd | Wuko",
};

const USAGE_SAMPLE = `import { Kbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-1.5 text-sm text-wuko-text">
      Press <Kbd>Ctrl</Kbd>
      <span aria-hidden="true">+</span>
      <Kbd>K</Kbd> to search
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "className",
    type: "string",
    default: "—",
    description: (
      <>
        Adjust size or spacing.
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

export default function KbdPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Kbd
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A keyboard key, for documenting shortcuts.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="kbd" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="flex items-center gap-1.5 text-sm text-wuko-text">
          Press <Kbd>Ctrl</Kbd>
          <span aria-hidden="true">+</span>
          <Kbd>K</Kbd> to search
        </div>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Forwards native attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders a real <code>kbd</code> element.
        </li>
        <li>
          Write key names out (<code>Ctrl</code>, <code>Shift</code>) rather
          than relying on symbols alone.
        </li>
      </ul>

      <Pager
        prev={{ title: "Input OTP", path: "/docs/components/input-otp" }}
        next={{ title: "Menubar", path: "/docs/components/menubar" }}
      />
    </>
  );
}
