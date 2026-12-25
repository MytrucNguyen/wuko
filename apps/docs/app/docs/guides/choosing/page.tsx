import { GuideTable } from "@/components/docs/guide-table";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose } from "@/components/docs/page-intro";
import { Pager } from "@/components/docs/pager";

export const metadata = {
  title: "Choosing a component | Wuko",
};

export default function ChoosingPage() {
  return (
    <>
      <PageIntro eyebrow="Guides" title="Choosing a component">
        Several components look alike and do different jobs. These tables say
        which one to reach for.
      </PageIntro>

      <H2 id="overlays">Something that opens on top</H2>
      <GuideTable
        caption="Overlays"
        head={["Use", "When"]}
        rows={[
          ["Modal", "A quick confirmation or short task with a title and a footer. One prop per slot."],
          ["Dialog", "The same, when you need a trigger, a custom header or a form that owns the footer."],
          ["AlertDialog", "The action is destructive or cannot be undone. It must be answered."],
          ["Sheet", "A side panel that keeps the page visible: filters, details, mobile navigation."],
          ["Popover", "A small panel anchored to a button: a picker, a short form."],
          ["Tooltip", "A few words naming a control. Never essential, never interactive."],
          ["HoverCard", "A richer preview of a link, for pointer users only."],
        ]}
      />

      <H2 id="choice">Picking from options</H2>
      <GuideTable
        caption="Choice controls"
        head={["Use", "When"]}
        rows={[
          ["RadioGroup", "One of two to five options, and seeing them all helps."],
          ["RadioCards", "One of a few options that each need a title and a description."],
          ["ToggleGroup", "One of a few short options that switch a view: day, week, month."],
          ["Select", "One of six or more options."],
          ["Combobox", "One of many options: long enough that people would rather type."],
          ["NativeSelect", "A plain form, or a phone-first screen where the platform picker is better."],
          ["Checkbox", "Any number of options, or a single agreement."],
          ["CheckboxCards", "Any number of options that each need a description."],
          ["Toggle", "One setting that takes effect immediately, with no Save button."],
        ]}
      />

      <H2 id="feedback">Telling people something</H2>
      <GuideTable
        caption="Feedback"
        head={["Use", "When"]}
        rows={[
          ["Alert", "A message that should stay on the page until dealt with."],
          ["Toast", "A brief confirmation of something that just happened. Never the only place for an error."],
          ["Spinner", "A short wait with no known length, under a few seconds."],
          ["Progress", "A longer task where you know, or can show, how far along it is."],
          ["Skeleton", "Content is loading and you know its shape."],
          ["EmptyState", "Loading finished and there is nothing to show."],
        ]}
      />

      <H2 id="navigation">Getting around</H2>
      <GuideTable
        caption="Navigation"
        head={["Use", "When"]}
        rows={[
          ["Navbar", "The top bar of an app: brand, a few main links, actions."],
          ["Sidebar", "More destinations than fit in a bar, or groups of them."],
          ["NavigationMenu", "A website header with dropdown panels of links."],
          ["Tabs", "Views of the same thing on one page."],
          ["Breadcrumb", "Showing where a page sits in a hierarchy."],
          ["Pagination", "Moving through pages of a long list."],
        ]}
      />

      <H2 id="menus">Menus of actions</H2>
      <GuideTable
        caption="Menus"
        head={["Use", "When"]}
        rows={[
          ["DropdownMenu", "Actions behind a button: a row menu, an account menu."],
          ["ContextMenu", "The same actions on right-click, as a shortcut to something also reachable elsewhere."],
          ["Menubar", "A desktop-style application menu: File, Edit, View."],
          ["Command", "A searchable list of commands, usually as a palette."],
        ]}
      />
      <Prose>
        Still unsure? Start with the simpler component. It is easier to move
        from a RadioGroup to a Select than to explain why a Combobox has three
        options in it.
      </Prose>

      <Pager
        prev={{ title: "Accessibility", path: "/docs/guides/accessibility" }}
        next={{ title: "Sign in", path: "/docs/examples/sign-in" }}
      />
    </>
  );
}
