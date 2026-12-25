"use client";

import { useState } from "react";

import { DatePicker } from "@/registry/default/ui/date-picker";

export function DatePickerExample() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <div className="w-64">
      <DatePicker aria-label="Start date" value={date} onValueChange={setDate} />
    </div>
  );
}
