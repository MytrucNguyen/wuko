import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/registry/default/ui/menubar";

export const metadata = {
  title: "Menubar | Wuko",
};

const USAGE_SAMPLE = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New file
            <MenubarShortcut>N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Open</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`;

const PROPS_ROWS = [
  {
    name: "MenubarItem variant",
    type: "\"default\" | \"destructive\"",
    default: "\"default\"",
    description: (
      <>
        Destructive styling for the item.
      </>
    ),
  },
  {
    name: "MenubarItem onSelect",
    type: "(event) => void",
    default: "—",
    description: (
      <>
        Called when the item is chosen.
      </>
    ),
  },
  {
    name: "Menubar value / onValueChange",
    type: "string / (value) => void",
    default: "—",
    description: (
      <>
        Control which menu is open.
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

export default function MenubarPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Menubar
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A desktop-style menu bar, like File, Edit and View in an editor. For
          site navigation use NavigationMenu.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="menubar" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New file
                <MenubarShortcut>N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Export</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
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
          Renders <code>{"role=\"menubar\""}</code>. Left and right arrows
          move between menus, up and down within one.
        </li>
        <li>
          It is one Tab stop. Use it for application commands, not for links
          between pages.
        </li>
      </ul>

      <Pager
        prev={{ title: "Kbd", path: "/docs/components/kbd" }}
        next={{ title: "Modal", path: "/docs/components/modal" }}
      />
    </>
  );
}
