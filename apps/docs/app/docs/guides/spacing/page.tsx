import { GuideTable } from "@/components/docs/guide-table";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose, ProseList } from "@/components/docs/page-intro";
import { Pager } from "@/components/docs/pager";
import { Button } from "@/registry/default/ui/button";
import { Input } from "@/registry/default/ui/input";

export const metadata = {
  title: "Spacing and layout | Wuko",
};

export default function SpacingPage() {
  return (
    <>
      <PageIntro eyebrow="Guides" title="Spacing and layout">
        Components set their own inner spacing. The space between them is
        yours, and a few consistent steps are what make a screen look designed.
      </PageIntro>

      <H2 id="scale">The steps to use</H2>
      <Prose>
        Wuko uses the Tailwind spacing scale. Almost every layout needs only
        these steps.
      </Prose>
      <GuideTable
        caption="Spacing steps"
        head={["Between", "Space", "Utility"]}
        rows={[
          ["A label and its control", "6px", <code key="a">gap-1.5</code>],
          ["Buttons in a row", "8px", <code key="b">gap-2</code>],
          ["A checkbox or radio and its label", "10px", <code key="c">gap-2.5</code>],
          ["Fields in a form", "16px", <code key="d">space-y-4</code>],
          ["Blocks on a page: cards, chart, table", "24px", <code key="e">space-y-6</code>],
          ["Sections of a form or page", "32px", <code key="f">space-y-8</code>],
        ]}
      />
      <Prose>
        The rule behind the table: things that belong together sit closer than
        things that do not. If two gaps look the same, the grouping is unclear.
      </Prose>

      <H2 id="sizes">Control sizes</H2>
      <Prose>
        Inputs, selects and buttons share heights so they line up in a row.
        Use one size per row, and the default size unless space is tight.
      </Prose>
      <GuideTable
        caption="Control sizes"
        head={["Size", "Height", "Use it for"]}
        rows={[
          ["sm", "32px", "Toolbars, table rows, dense panels"],
          ["md", "40px", "The default: forms and page actions"],
          ["lg", "48px", "A single prominent action, touch-first screens"],
        ]}
      />
      <div className="mb-6 flex flex-wrap items-end gap-2 rounded-lg border border-wuko-border bg-wuko-card/40 p-6">
        <Input aria-label="Email" placeholder="you@example.com" className="max-w-56" />
        <Button>Invite</Button>
      </div>

      <H2 id="widths">Widths</H2>
      <ProseList>
        <li>
          Cap forms at <code>max-w-md</code> (28rem). A full-width form on a
          large screen is hard to scan and makes short answers look wrong.
        </li>
        <li>
          Cap running text at about 65 characters per line:{" "}
          <code>max-w-prose</code>.
        </li>
        <li>
          Dialogs default to <code>max-w-md</code>. Go wider only for content
          that needs it, such as a table.
        </li>
        <li>
          Give a Card <code>p-5</code> (its default) or <code>p-4</code> when
          several sit in a grid.
        </li>
      </ProseList>

      <H2 id="page">Page layout</H2>
      <ProseList>
        <li>
          Put the main action in the PageHeader, top right. One primary button
          per view.
        </li>
        <li>
          In a row of buttons the primary action goes last, with the quieter
          one before it.
        </li>
        <li>
          Below the <code>md</code> breakpoint, stack columns and move the
          Sidebar into a Sheet.
        </li>
        <li>
          Keep interactive targets at least 24 by 24 pixels, and give
          neighbours 8 pixels of space on touch screens.
        </li>
      </ProseList>

      <Pager
        prev={{ title: "Theming", path: "/docs/guides/theming" }}
        next={{ title: "Accessibility", path: "/docs/guides/accessibility" }}
      />
    </>
  );
}
