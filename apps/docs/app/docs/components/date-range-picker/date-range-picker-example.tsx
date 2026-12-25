"use client";

import { useState } from "react";

import {
  type DateRange,
  DateRangePicker,
} from "@/registry/default/ui/date-range-picker";

export function DateRangePickerExample() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <div className="w-72">
      <DateRangePicker
        aria-label="Report period"
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}
