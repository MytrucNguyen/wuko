import { ExamplePage } from "@/components/docs/example-page";
import { Pager } from "@/components/docs/pager";

import { SettingsExample } from "../_components/settings";

export const metadata = {
  title: "Settings example | Wuko",
};

export default function SettingsExamplePage() {
  return (
    <ExamplePage
      title="Settings"
      sourcePath="app/docs/examples/_components/settings.tsx"
      intro="A settings form in two sections, using every kind of control together."
      uses={["input", "textarea", "field", "select", "toggle", "radio-group", "separator", "button", "toast"]}
      notes={[
        "The form is capped at max-w-md. Wide forms are harder to scan.",
        "Fields are 1rem apart and sections 2rem apart, with a Separator between them. See Spacing and layout.",
        "Select gets its label and hint through Field; Input and Textarea have them built in.",
        "Each section is a real section with a heading, and the radio group is named by its visible label.",
        "The primary action is last and on the right; Cancel is quieter and beside it.",
      ]}
      pager={
        <Pager
          prev={{ title: "Sign in", path: "/docs/examples/sign-in" }}
          next={{ title: "Dashboard", path: "/docs/examples/dashboard" }}
        />
      }
    >
      <div className="p-6 sm:p-10">
        <SettingsExample />
      </div>
    </ExamplePage>
  );
}
