import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { DateRangePickerExample } from "./date-range-picker-example";

export const metadata = {
  title: "Date Range Picker | Wuko",
};

const USAGE_SAMPLE = `"use client";

import { useState } from "react";

import {
  type DateRange,
  DateRangePicker,
} from "@/components/ui/date-range-picker";

export function Example() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <DateRangePicker
      aria-label="Report period"
      value={range}
      onValueChange={setRange}
    />
  );
}`;

const PROPS_ROWS = [
  {
    name: "value",
    type: "{ from?: Date; to?: Date }",
    default: "—",
    description: (
      <>
        The selected range. Either end may be undefined while picking.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(range) => void",
    default: "—",
    description: (
      <>
        Called on every click: once with the start, again with the complete
        range.
      </>
    ),
  },
  {
    name: "placeholder",
    type: "string",
    default: "\"Pick a date range\"",
    description: (
      <>
        Trigger text when nothing is selected.
      </>
    ),
  },
  {
    name: "formatDate",
    type: "(date: Date) => string",
    default: "locale format",
    description: (
      <>
        How each end of the range is shown.
      </>
    ),
  },
  {
    name: "min / max",
    type: "Date",
    default: "—",
    description: (
      <>
        Earliest and latest selectable days.
      </>
    ),
  },
  {
    name: "numberOfMonths",
    type: "number",
    default: "2",
    description: (
      <>
        Months shown side by side. Small screens always show one.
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

export default function DateRangePickerPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Date Range Picker
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A start-and-end date field: a trigger that opens a two-month
          Calendar in a Popover. For a single date, use DatePicker.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="date-range-picker" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <DateRangePickerExample />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Other props (<code>id</code>, <code>aria-invalid</code>,{" "}
        <code>aria-describedby</code>, <code>className</code>) land on the
        trigger button, so it works inside a <code>FieldControl</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Give the trigger a name with <code>aria-label</code> or a{" "}
          <code>FieldLabel</code>. The current range is added to the name, so
          it is read out.
        </li>
        <li>
          The popover stays open until both ends are chosen, then closes and
          returns focus to the trigger. Escape closes it without changing the
          value.
        </li>
        <li>
          Validate the range yourself (for example a maximum length) and
          report problems in text.
        </li>
      </ul>

      <Pager
        prev={{ title: "Date Picker", path: "/docs/components/date-picker" }}
        next={{ title: "Dialog", path: "/docs/components/dialog" }}
      />
    </>
  );
}
