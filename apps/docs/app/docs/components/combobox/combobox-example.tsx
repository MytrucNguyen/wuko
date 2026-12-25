"use client";

import { useState } from "react";

import { Combobox } from "@/registry/default/ui/combobox";

const FRAMEWORKS = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "vite", label: "Vite" },
  { value: "nuxt", label: "Nuxt", disabled: true },
];

export function ComboboxExample() {
  const [value, setValue] = useState("");
  return (
    <div className="w-64">
      <Combobox
        aria-label="Framework"
        options={FRAMEWORKS}
        value={value}
        onValueChange={setValue}
        placeholder="Select a framework"
        searchPlaceholder="Search frameworks"
      />
    </div>
  );
}
