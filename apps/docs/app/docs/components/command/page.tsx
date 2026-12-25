import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/default/ui/command";

export const metadata = {
  title: "Command | Wuko",
};

const USAGE_SAMPLE = `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export function Example() {
  return (
    <Command className="w-full max-w-sm border border-wuko-border">
      <CommandInput placeholder="Type a command or search" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem>Installation</CommandItem>
          <CommandItem>Quick Start</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem>
            Toggle theme
            <CommandShortcut>T</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`;

const COMMAND_PALETTE_SAMPLE = `const [open, setOpen] = useState(false);

useEffect(() => {
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      setOpen((value) => !value);
    }
  }
  document.addEventListener("keydown", onKeyDown);
  return () => document.removeEventListener("keydown", onKeyDown);
}, []);

return (
  <CommandDialog open={open} onOpenChange={setOpen}>
    <CommandInput placeholder="Search" />
    <CommandList>
      <CommandEmpty>No results.</CommandEmpty>
      <CommandGroup heading="Pages">
        <CommandItem onSelect={() => setOpen(false)}>Installation</CommandItem>
      </CommandGroup>
    </CommandList>
  </CommandDialog>
);`;

const PROPS_ROWS = [
  {
    name: "CommandItem onSelect",
    type: "(value: string) => void",
    default: "—",
    description: (
      <>
        Called when the item is chosen by click or Enter.
      </>
    ),
  },
  {
    name: "CommandItem value",
    type: "string",
    default: "text content",
    description: (
      <>
        The string the filter matches against.
      </>
    ),
  },
  {
    name: "CommandGroup heading",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Group label.
      </>
    ),
  },
  {
    name: "CommandDialog open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Controls the palette.
      </>
    ),
  },
  {
    name: "CommandDialog title / description",
    type: "string",
    default: "generic text",
    description: (
      <>
        Visually hidden names for the dialog.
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

export default function CommandPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Command
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A filterable list of commands with groups, shortcuts, and an empty
          state. Wrap it in <code>CommandDialog</code> for a command palette.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="command" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Command className="w-full max-w-sm border border-wuko-border">
          <CommandInput placeholder="Type a command or search" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem>Installation</CommandItem>
              <CommandItem>Quick Start</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem>
                Toggle theme
                <CommandShortcut>T</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="command-palette">Command palette</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>CommandDialog</code> puts the same list in a dialog pinned near
        the top of the viewport. Control it with <code>open</code> and{" "}
        <code>onOpenChange</code>, and bind your own shortcut.
      </p>
      <CodeBlock lang="tsx" code={COMMAND_PALETTE_SAMPLE} />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Every part forwards the props of the matching <code>cmdk</code> part.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The input owns focus; arrow keys move the highlighted item and Enter
          runs it.
        </li>
        <li>
          <code>CommandDialog</code> always renders a title and description
          for screen readers, visually hidden.
        </li>
      </ul>

      <Pager
        prev={{ title: "Combobox", path: "/docs/components/combobox" }}
        next={{ title: "Context Menu", path: "/docs/components/context-menu" }}
      />
    </>
  );
}
