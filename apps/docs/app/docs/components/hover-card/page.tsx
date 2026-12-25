import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/default/ui/hover-card";

export const metadata = {
  title: "Hover Card | Wuko",
};

const USAGE_SAMPLE = `import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a
          href="/docs/components/hover-card"
          className="text-sm font-medium text-wuko-accent underline underline-offset-4"
        >
          @wuko
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="font-semibold text-wuko-heading">Wuko</div>
        <p>Accessible React components, themed with one CSS file.</p>
      </HoverCardContent>
    </HoverCard>
  );
}`;

const PROPS_ROWS = [
  {
    name: "openDelay",
    type: "number",
    default: "700",
    description: (
      <>
        Milliseconds before it opens.
      </>
    ),
  },
  {
    name: "closeDelay",
    type: "number",
    default: "300",
    description: (
      <>
        Milliseconds before it closes.
      </>
    ),
  },
  {
    name: "HoverCardContent side / align",
    type: "string",
    default: "\"bottom\" / \"center\"",
    description: (
      <>
        Placement against the trigger.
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

export default function HoverCardPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Hover Card
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A preview that appears when a link is hovered or focused, for
          sighted pointer users.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="hover-card" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <HoverCard>
          <HoverCardTrigger asChild>
            <a
              href="/docs/components/hover-card"
              className="text-sm font-medium text-wuko-accent underline underline-offset-4"
            >
              @wuko
            </a>
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="font-semibold text-wuko-heading">Wuko</div>
            <p>Accessible React components, themed with one CSS file.</p>
          </HoverCardContent>
        </HoverCard>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The parts are Radix HoverCard parts and take their props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          It is not available on touch and is not announced by screen readers,
          so never put essential content or actions in it.
        </li>
        <li>
          The trigger should be a link that goes somewhere showing the same
          information.
        </li>
      </ul>

      <Pager
        prev={{ title: "File Upload", path: "/docs/components/file-upload" }}
        next={{ title: "Input", path: "/docs/components/input" }}
      />
    </>
  );
}
