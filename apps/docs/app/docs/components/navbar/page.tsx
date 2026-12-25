import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarNav,
} from "@/registry/default/ui/navbar";

export const metadata = {
  title: "Navbar | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarNav,
} from "@/components/ui/navbar";

export function Example() {
  return (
    <Navbar className="static rounded-lg border">
      <NavbarBrand>Acme</NavbarBrand>
      <NavbarNav>
        <NavbarLink href="#" active>
          Overview
        </NavbarLink>
        <NavbarLink href="#">Projects</NavbarLink>
        <NavbarLink href="#">Settings</NavbarLink>
      </NavbarNav>
      <NavbarActions>
        <Button size="sm">New project</Button>
      </NavbarActions>
    </Navbar>
  );
}`;

const PROPS_ROWS = [
  {
    name: "NavbarLink active",
    type: "boolean",
    default: "false",
    description: (
      <>
        Marks the current page.
      </>
    ),
  },
  {
    name: "NavbarLink asChild",
    type: "boolean",
    default: "false",
    description: (
      <>
        Render the child element, for example a router <code>Link</code>.
      </>
    ),
  },
  {
    name: "NavbarNav aria-label",
    type: "string",
    default: "\"Main\"",
    description: (
      <>
        Name of the navigation landmark.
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

export default function NavbarPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Navbar
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          The bar across the top of an app: brand, primary links, and actions.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="navbar" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Navbar className="static rounded-lg border">
          <NavbarBrand>Acme</NavbarBrand>
          <NavbarNav>
            <NavbarLink href="#" active>
              Overview
            </NavbarLink>
            <NavbarLink href="#">Projects</NavbarLink>
            <NavbarLink href="#">Settings</NavbarLink>
          </NavbarNav>
          <NavbarActions>
            <Button size="sm">New project</Button>
          </NavbarActions>
        </Navbar>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Every part forwards the native attributes of the element it renders.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          <code>Navbar</code> is a <code>header</code> and{" "}
          <code>NavbarNav</code> a <code>nav</code> landmark. The active link
          carries <code>{"aria-current=\"page\""}</code>.
        </li>
        <li>
          <code>NavbarNav</code> is hidden below the <code>md</code>{" "}
          breakpoint. Put the same links in a Sheet for small screens so they
          stay reachable.
        </li>
      </ul>

      <Pager
        prev={{ title: "Native Select", path: "/docs/components/native-select" }}
        next={{ title: "Navigation Menu", path: "/docs/components/navigation-menu" }}
      />
    </>
  );
}
