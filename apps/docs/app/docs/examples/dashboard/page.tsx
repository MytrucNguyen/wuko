import { ExamplePage } from "@/components/docs/example-page";
import { Pager } from "@/components/docs/pager";

import { DashboardExample } from "../_components/dashboard";

export const metadata = {
  title: "Dashboard example | Wuko",
};

export default function DashboardExamplePage() {
  return (
    <ExamplePage
      title="Dashboard"
      sourcePath="app/docs/examples/_components/dashboard.tsx"
      intro="An app shell with a sidebar, a page header, stat cards, a chart and a table."
      uses={["sidebar", "page-header", "card", "chart", "data-table", "badge", "button"]}
      notes={[
        "Sidebar and PageHeader frame the page; everything else sits in one column with 1.5rem between blocks.",
        "The stat cards are a description list, so each number is announced with its label.",
        "The chart has a title that states the trend in words, and the same data is available in text.",
        "Status uses a Badge with a word in it, not color alone.",
        "The sidebar hides below the md breakpoint. In a real app, put the same sections in a Sheet.",
      ]}
      pager={
        <Pager
          prev={{ title: "Settings", path: "/docs/examples/settings" }}
          next={{ title: "Empty state", path: "/docs/examples/empty-state" }}
        />
      }
    >
      <DashboardExample />
    </ExamplePage>
  );
}
