import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { FileUploadExample } from "./file-upload-example";

export const metadata = {
  title: "File Upload | Wuko",
};

const USAGE_SAMPLE = `"use client";

import { useState } from "react";

import { FileUpload } from "@/components/ui/file-upload";

export function Example() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <FileUpload
      aria-label="Attachments"
      multiple
      accept="image/png,application/pdf"
      value={files}
      onValueChange={setFiles}
      hint="PNG or PDF, up to 10 MB each"
    />
  );
}`;

const PROPS_ROWS = [
  {
    name: "value",
    type: "File[]",
    default: "—",
    description: (
      <>
        Required. The chosen files.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(files: File[]) => void",
    default: "—",
    description: (
      <>
        Required. Called when files are added or removed.
      </>
    ),
  },
  {
    name: "multiple",
    type: "boolean",
    default: "false",
    description: (
      <>
        Allow more than one file. Without it a new file replaces the old one.
      </>
    ),
  },
  {
    name: "label / hint",
    type: "string",
    default: "—",
    description: (
      <>
        The two lines of text in the drop zone.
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

export default function FileUploadPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          File Upload
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A drop zone with a list of chosen files. It collects files; sending
          them is up to you.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="file-upload" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <FileUploadExample />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Other props (<code>accept</code>, <code>name</code>,{" "}
        <code>required</code>, <code>aria-label</code>) go to the underlying
        file input.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The drop zone is a label around a real file input, so it is
          reachable by Tab and opened with Enter or Space.
        </li>
        <li>
          Each file has a Remove button named after the file.
        </li>
        <li>
          <code>accept</code> is a hint, not validation. Check type and size
          yourself and report problems in text.
        </li>
      </ul>

      <Pager
        prev={{ title: "Field", path: "/docs/components/field" }}
        next={{ title: "Hover Card", path: "/docs/components/hover-card" }}
      />
    </>
  );
}
