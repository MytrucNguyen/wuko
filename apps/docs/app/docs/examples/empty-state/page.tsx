import { ExamplePage } from "@/components/docs/example-page";
import { Pager } from "@/components/docs/pager";

import { EmptyStateExample } from "../_components/empty-state";

export const metadata = {
  title: "Empty state example | Wuko",
};

export default function EmptyStateExamplePage() {
  return (
    <ExamplePage
      title="Empty state"
      sourcePath="app/docs/examples/_components/empty-state.tsx"
      intro="A table with nothing in it yet. Press the button to see it fill, and Clear all to come back."
      uses={["data-table", "empty-state", "button"]}
      notes={[
        "The empty state says what is missing, what will appear, and offers the one action that fixes it.",
        "It is passed through the emptyState prop, so it sits inside the table and the column headers stay visible.",
        "The page heading stays in place whether or not there is data, so the layout does not jump.",
      ]}
      pager={
        <Pager
          prev={{ title: "Dashboard", path: "/docs/examples/dashboard" }}
          next={{ title: "Components", path: "/docs/components" }}
        />
      }
    >
      <EmptyStateExample />
    </ExamplePage>
  );
}
