import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { AspectRatio } from "@/registry/default/ui/aspect-ratio";

export const metadata = {
  title: "Aspect Ratio | Wuko",
};

const USAGE_SAMPLE = `import { AspectRatio } from "@/components/ui/aspect-ratio";

export function Example() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-border/30 text-sm text-wuko-text"
      >
        16 / 9
      </AspectRatio>
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "ratio",
    type: "number",
    default: "1",
    description: (
      <>
        Width divided by height, for example <code>16 / 9</code>.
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

export default function AspectRatioPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Aspect Ratio
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Holds its content at a fixed width-to-height ratio, so images and
          embeds do not shift the page while they load.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="aspect-ratio" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="w-full max-w-sm">
          <AspectRatio
            ratio={16 / 9}
            className="flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-border/30 text-sm text-wuko-text"
          >
            16 / 9
          </AspectRatio>
        </div>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>div</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Purely layout. Give an image inside it a real <code>alt</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Alert Dialog", path: "/docs/components/alert-dialog" }}
        next={{ title: "Avatar", path: "/docs/components/avatar" }}
      />
    </>
  );
}
