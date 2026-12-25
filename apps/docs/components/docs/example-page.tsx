import type { ReactNode } from "react";

import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose, ProseList } from "@/components/docs/page-intro";
import { getRegistryItemUrl } from "@/lib/registry/base-url";
import { readSource } from "@/lib/read-source";

export interface ExamplePageProps {
  title: string;
  intro: ReactNode;
  /** The live example. */
  children: ReactNode;
  /** Path of the example source, relative to the docs app root. */
  sourcePath: string;
  /** Components the example is built from, for the install command. */
  uses: string[];
  /** What to notice in the example. */
  notes: ReactNode[];
  pager: ReactNode;
}

/** Shared layout for an Examples page: live preview, notes, install, source. */
export async function ExamplePage({
  title,
  intro,
  children,
  sourcePath,
  uses,
  notes,
  pager,
}: ExamplePageProps) {
  const source = await readSource(sourcePath);
  const install = `npx shadcn@latest add ${uses.map((name) => getRegistryItemUrl(name)).join(" \\\n  ")}`;
  return (
    <>
      <PageIntro eyebrow="Examples" title={title}>
        {intro}
      </PageIntro>

      <div className="mb-8 overflow-hidden rounded-lg border border-wuko-border bg-wuko-card/40">
        {children}
      </div>

      <H2 id="notes">What to notice</H2>
      <ProseList>
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ProseList>

      <H2 id="install">Install the pieces</H2>
      <Prose>
        The example is not a registry item. Install the components it uses
        (the theme comes with them), then copy the code below into your
        project.
      </Prose>
      <CodeBlock filename="terminal" lang="bash" code={install} />

      <H2 id="code">Code</H2>
      <CodeBlock
        filename={sourcePath.split("/").pop()}
        lang="tsx"
        code={source}
        defaultExpanded
      />

      {pager}
    </>
  );
}
