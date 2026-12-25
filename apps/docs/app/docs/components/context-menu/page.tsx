import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/registry/default/ui/context-menu";

export const metadata = {
  title: "Context Menu | Wuko",
};

const USAGE_SAMPLE = `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-28 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-wuko-text-muted text-sm text-wuko-text-muted"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Copy
          <ContextMenuShortcut>C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`;

const PROPS_ROWS = [
  {
    name: "ContextMenuItem variant",
    type: "\"default\" | \"destructive\"",
    default: "\"default\"",
    description: (
      <>
        Destructive styling for the item.
      </>
    ),
  },
  {
    name: "ContextMenuItem inset",
    type: "boolean",
    default: "false",
    description: (
      <>
        Indent to line up with checkbox and radio items.
      </>
    ),
  },
  {
    name: "ContextMenuItem onSelect",
    type: "(event) => void",
    default: "—",
    description: (
      <>
        Called when the item is chosen.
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

export default function ContextMenuPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Context Menu
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A menu opened by right-click or long-press on an area. Use it for
          shortcuts to actions that are also available somewhere visible.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="context-menu" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ContextMenu>
          <ContextMenuTrigger
            tabIndex={0}
            className="flex h-28 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-wuko-text-muted text-sm text-wuko-text-muted"
          >
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              Copy
              <ContextMenuShortcut>C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>Duplicate</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Mirrors DropdownMenu: checkbox items, radio items, labels and submenus
        are exported too.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Keyboard users open it with Shift+F10 or the Menu key, so the
          trigger must be focusable: add <code>{"tabIndex={0}"}</code> if it
          is not already.
        </li>
        <li>
          Never make a context menu the only way to reach an action; touch and
          many keyboard users will not find it.
        </li>
      </ul>

      <Pager
        prev={{ title: "Command", path: "/docs/components/command" }}
        next={{ title: "Data List", path: "/docs/components/data-list" }}
      />
    </>
  );
}
