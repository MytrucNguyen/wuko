import { CodeBlock } from "@/components/docs/code-block";
import { getRegistrySource } from "@/lib/registry/build-item";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs";

export interface InstallationTabsProps {
  name: string;
}

/** Names a component file exports, in source order, for the import line. */
function exportedNames(source: string): string[] {
  const names: string[] = [];
  for (const match of source.matchAll(
    /^export (?:const|function) ([A-Za-z]\w*)/gm,
  )) {
    if (!names.includes(match[1])) names.push(match[1]);
  }
  return names;
}

export async function InstallationTabs({ name }: InstallationTabsProps) {
  const sourceContent = await getRegistrySource(name);
  const names = exportedNames(sourceContent);
  const oneLine = `import { ${names.join(", ")} } from "wuko-ui";`;
  const importLine =
    oneLine.length <= 80
      ? oneLine
      : `import {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "wuko-ui";`;

  return (
    // "Package" is the way in: install once, import what you need.
    // "Source" is the component file itself, for reading or forking.
    <Tabs defaultValue="package" className="mb-3">
      <TabsList>
        <TabsTrigger value="package">Package</TabsTrigger>
        <TabsTrigger value="source">Source</TabsTrigger>
      </TabsList>
      <TabsContent value="package" className="space-y-3">
        <CodeBlock filename="terminal" lang="bash" code="npm install wuko-ui" />
        <CodeBlock filename="import" lang="tsx" code={importLine} />
      </TabsContent>
      <TabsContent value="source">
        <CodeBlock
          filename={`${name}.tsx`}
          lang="tsx"
          code={sourceContent}
        />
      </TabsContent>
    </Tabs>
  );
}
