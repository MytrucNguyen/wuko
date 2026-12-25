import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/default/ui/input-otp";

export const metadata = {
  title: "Input OTP | Wuko",
};

const USAGE_SAMPLE = `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export function Example() {
  return (
    <InputOTP maxLength={6} aria-label="Verification code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}`;

const PROPS_ROWS = [
  {
    name: "maxLength",
    type: "number",
    default: "—",
    description: (
      <>
        Required. Number of characters; render one <code>InputOTPSlot</code>{" "}
        per character.
      </>
    ),
  },
  {
    name: "value / onChange",
    type: "string / (value) => void",
    default: "—",
    description: (
      <>
        Controlled value.
      </>
    ),
  },
  {
    name: "onComplete",
    type: "(value: string) => void",
    default: "—",
    description: (
      <>
        Called when every slot is filled.
      </>
    ),
  },
  {
    name: "pattern",
    type: "string",
    default: "digits",
    description: (
      <>
        Allowed characters, as a regular expression source.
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

export default function InputOTPPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Input OTP
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A one-time-code field with one box per character. It is a single
          input underneath, so paste and SMS autofill work.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="input-otp" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <InputOTP maxLength={6} aria-label="Verification code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>InputOTP</code> takes every input-otp <code>OTPInput</code>{" "}
        prop.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Screen readers see one text field, not six. Name it with{" "}
          <code>aria-label</code> or a label.
        </li>
        <li>
          Never clear the field or move focus on error without saying why in
          text.
        </li>
      </ul>

      <Pager
        prev={{ title: "Input Group", path: "/docs/components/input-group" }}
        next={{ title: "Kbd", path: "/docs/components/kbd" }}
      />
    </>
  );
}
