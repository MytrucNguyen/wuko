import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/default/ui/navigation-menu";

export const metadata = {
  title: "Navigation Menu | Wuko",
};

const USAGE_SAMPLE = `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export function Example() {
  return (
    <NavigationMenu aria-label="Site">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-56 gap-1">
              <li>
                <NavigationMenuLink href="/docs/installation" className="w-full justify-start">
                  Installation
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/docs/quick-start" className="w-full justify-start">
                  Quick Start
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components">Components</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`;

const PROPS_ROWS = [
  {
    name: "NavigationMenuLink active",
    type: "boolean",
    default: "false",
    description: (
      <>
        Marks the current page and sets <code>aria-current</code>.
      </>
    ),
  },
  {
    name: "NavigationMenuLink asChild",
    type: "boolean",
    default: "false",
    description: (
      <>
        Render the child element, for example a router <code>Link</code>.
      </>
    ),
  },
  {
    name: "NavigationMenu delayDuration",
    type: "number",
    default: "200",
    description: (
      <>
        Milliseconds before a panel opens on hover.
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

export default function NavigationMenuPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Navigation Menu
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Site navigation with optional dropdown panels for groups of links.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="navigation-menu" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <NavigationMenu aria-label="Site">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-56 gap-1">
                  <li>
                    <NavigationMenuLink href="/docs/installation" className="w-full justify-start">
                      Installation
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/docs/quick-start" className="w-full justify-start">
                      Quick Start
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="/docs/components">Components</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The parts are Radix NavigationMenu parts and take their props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders a <code>nav</code> landmark. Name it with{" "}
          <code>aria-label</code> when the page has more than one.
        </li>
        <li>
          Triggers are buttons with <code>aria-expanded</code>; panels open on
          click, Enter or Space as well as hover, and Escape closes them.
        </li>
      </ul>

      <Pager
        prev={{ title: "Navbar", path: "/docs/components/navbar" }}
        next={{ title: "Page Header", path: "/docs/components/page-header" }}
      />
    </>
  );
}
