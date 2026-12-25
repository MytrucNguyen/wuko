import { ExamplePage } from "@/components/docs/example-page";
import { Pager } from "@/components/docs/pager";

import { SignInExample } from "../_components/sign-in";

export const metadata = {
  title: "Sign in example | Wuko",
};

export default function SignInExamplePage() {
  return (
    <ExamplePage
      title="Sign in"
      sourcePath="app/docs/examples/_components/sign-in.tsx"
      intro="A sign-in card with inline validation: the smallest complete form."
      uses={["card", "input", "checkbox", "field", "button", "toast"]}
      notes={[
        "Errors appear only after the first submit, in text under each field, and are linked to the field for screen readers.",
        "The inputs set autoComplete, so password managers can fill them.",
        "The form turns off the browser bubbles with noValidate and reports errors itself, so they match the theme and can be read back.",
        "Success is confirmed with a Toast. Nothing essential is only in the toast.",
      ]}
      pager={
        <Pager
          prev={{ title: "Choosing a component", path: "/docs/guides/choosing" }}
          next={{ title: "Settings", path: "/docs/examples/settings" }}
        />
      }
    >
      <div className="p-6 sm:p-10">
        <SignInExample />
      </div>
    </ExamplePage>
  );
}
