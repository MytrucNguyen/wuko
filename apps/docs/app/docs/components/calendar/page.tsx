import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Calendar } from "@/registry/default/ui/calendar";

export const metadata = {
  title: "Calendar | Wuko",
};

const USAGE_SAMPLE = `import { Calendar } from "@/components/ui/calendar";

export function Example() {
  return (
    <Calendar mode="single" className="rounded-lg border border-wuko-border" />
  );
}`;

const PROPS_ROWS = [
  {
    name: "mode",
    type: "\"single\" | \"multiple\" | \"range\"",
    default: "—",
    description: (
      <>
        What can be selected.
      </>
    ),
  },
  {
    name: "selected / onSelect",
    type: "depends on mode",
    default: "—",
    description: (
      <>
        Controlled selection.
      </>
    ),
  },
  {
    name: "disabled",
    type: "Matcher | Matcher[]",
    default: "—",
    description: (
      <>
        Days that cannot be picked, for example{" "}
        <code>{"{ before: new Date() }"}</code>.
      </>
    ),
  },
  {
    name: "numberOfMonths",
    type: "number",
    default: "1",
    description: (
      <>
        How many months to show side by side.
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

export default function CalendarPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Calendar
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A month grid for picking a day, several days, or a range. Built on
          react-day-picker.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="calendar" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Calendar mode="single" className="rounded-lg border border-wuko-border" />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Takes every react-day-picker <code>DayPicker</code> prop.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Arrow keys move by day, Page Up and Page Down by month, Home and End
          to the start and end of the week.
        </li>
        <li>
          Each day is a button with a full date as its accessible name. Today
          and the selected day are announced.
        </li>
      </ul>

      <Pager
        prev={{ title: "Button Group", path: "/docs/components/button-group" }}
        next={{ title: "Card", path: "/docs/components/card" }}
      />
    </>
  );
}
