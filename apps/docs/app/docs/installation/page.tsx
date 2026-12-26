import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InfoCallout } from "@/components/docs/info-callout";
import { Pager } from "@/components/docs/pager";

export const metadata = {
  title: "Installation | Wuko",
};

const CSS_SNIPPET = `@import "tailwindcss";
@import "wuko-ui/theme.css";`;

const USE_SNIPPET = `import { Button } from "wuko-ui";

export default function Page() {
  return <Button>Save changes</Button>;
}`;

const PLAIN_SNIPPET = `// once, in your app entry or root layout
import "wuko-ui/styles.css";`;

export default function InstallationPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Getting Started
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Installation
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Install one package, add one line of CSS, and import the
          components you need.
        </p>
      </header>

      <InfoCallout title="Before you start">
        Wuko needs <code>React 19</code>. Styling works best with{" "}
        <code>Tailwind v4</code>; there is a ready-made stylesheet if your app
        does not use Tailwind.
      </InfoCallout>

      <H2 id="install">1. Install the package</H2>
      <CodeBlock filename="terminal" lang="bash" code="npm install wuko-ui" />
      <p className="mb-4 mt-4 text-[14px] leading-relaxed text-wuko-text">
        That one package holds every component. Your bundler only ships the
        ones you import.
      </p>

      <H2 id="styles">2. Add the theme</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        In the stylesheet where you import Tailwind, add one line after it:
      </p>
      <CodeBlock filename="app/globals.css" lang="css" code={CSS_SNIPPET} />
      <p className="mb-4 mt-4 text-[14px] leading-relaxed text-wuko-text">
        It brings in the color tokens for dark and light, makes them
        available as utilities such as <code>bg-wuko-card</code>, and tells
        Tailwind to pick up the classes the components use.
      </p>

      <H2 id="use">3. Use a component</H2>
      <CodeBlock filename="app/page.tsx" lang="tsx" code={USE_SNIPPET} />
      <p className="mb-4 mt-4 text-[14px] leading-relaxed text-wuko-text">
        Every component is exported from <code>wuko</code>. You can also
        import one at a time, for example{" "}
        <code>{'import { Button } from "wuko-ui/button"'}</code>.
      </p>

      <H2 id="without-tailwind">Not using Tailwind?</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Skip step 2 and import the ready-made stylesheet instead. It contains
        the theme and every style the components need.
      </p>
      <CodeBlock filename="app/layout.tsx" lang="tsx" code={PLAIN_SNIPPET} />
      <p className="mt-3 text-[13px] leading-relaxed text-wuko-text-muted">
        Two things to know. It includes a CSS reset, which affects the rest of
        your page. And Tailwind class names passed to{" "}
        <code>className</code> will do nothing, because your app is not
        generating them; use your own classes or the <code>style</code> prop.
      </p>

      <H2 id="updating">Updating</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Fixes and new components arrive with a new version:
      </p>
      <CodeBlock filename="terminal" lang="bash" code="npm update wuko-ui" />

      <H2 id="verify-theming">Check the theme</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Dark is the default. To see light mode, set{" "}
        <code>{'<html data-theme="light">'}</code> in your dev tools or your
        layout. Every component switches with it.
      </p>
      <InfoCallout>
        To change colors or build a theme toggle, see the Theming guide. The
        tokens respond to <code>data-theme</code> without any component-side
        code.
      </InfoCallout>

      <Pager next={{ title: "Quick Start", path: "/docs/quick-start" }} />
    </>
  );
}
