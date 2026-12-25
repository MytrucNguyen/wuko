import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Field,
  FieldControl,
  FieldError,
  FieldHint,
  FieldLabel,
} from "@/registry/default/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

export const metadata = {
  title: "Field | Wuko",
};

const USAGE_SAMPLE = `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Field,
  FieldControl,
  FieldError,
  FieldHint,
  FieldLabel,
} from "@/components/ui/field";

export function Example() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Role</FieldLabel>
      <Select>
        <FieldControl>
          <SelectTrigger>
            <SelectValue placeholder="Choose a role" />
          </SelectTrigger>
        </FieldControl>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="viewer">Viewer</SelectItem>
        </SelectContent>
      </Select>
      <FieldHint>Controls what this person can change.</FieldHint>
      <FieldError>Pick a role.</FieldError>
    </Field>
  );
}`;

const INVALID_SAMPLE = `<Field invalid className="max-w-xs">
  <FieldLabel>Role</FieldLabel>
  <Select>
    <FieldControl>
      <SelectTrigger>
        <SelectValue placeholder="Choose a role" />
      </SelectTrigger>
    </FieldControl>
    <SelectContent>
      <SelectItem value="admin">Admin</SelectItem>
      <SelectItem value="editor">Editor</SelectItem>
    </SelectContent>
  </Select>
  <FieldError>Pick a role.</FieldError>
</Field>`;

const PROPS_ROWS = [
  {
    name: "Field invalid",
    type: "boolean",
    default: "false",
    description: (
      <>
        Marks the control invalid and shows <code>FieldError</code>.
      </>
    ),
  },
  {
    name: "Field id",
    type: "string",
    default: "generated",
    description: (
      <>
        Override the control id.
      </>
    ),
  },
  {
    name: "FieldControl children",
    type: "ReactElement",
    default: "—",
    description: (
      <>
        Required. The single focusable element to wire up.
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

export default function FieldPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Field
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Label, hint, and error wiring for any control. <code>Input</code>{" "}
          and <code>Textarea</code> have this built in; <code>Field</code>{" "}
          gives the same treatment to Select, Checkbox, Toggle, Combobox, and
          your own inputs.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="field" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Field className="max-w-xs">
          <FieldLabel>Role</FieldLabel>
          <Select>
            <FieldControl>
              <SelectTrigger>
                <SelectValue placeholder="Choose a role" />
              </SelectTrigger>
            </FieldControl>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
          <FieldHint>Controls what this person can change.</FieldHint>
          <FieldError>Pick a role.</FieldError>
        </Field>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="invalid">Invalid state</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Set <code>invalid</code> on the <code>Field</code>. The control gets{" "}
        <code>aria-invalid</code>, and <code>FieldError</code> appears and is
        linked to the control. It renders nothing while the field is valid, so
        you can leave it in place.
      </p>
      <ExampleSurface>
        <Field invalid className="max-w-xs">
          <FieldLabel>Role</FieldLabel>
          <Select>
            <FieldControl>
              <SelectTrigger>
                <SelectValue placeholder="Choose a role" />
              </SelectTrigger>
            </FieldControl>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="editor">Editor</SelectItem>
            </SelectContent>
          </Select>
          <FieldError>Pick a role.</FieldError>
        </Field>
      </ExampleSurface>
      <CodeBlock lang="tsx" code={INVALID_SAMPLE} />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>FieldLabel</code>, <code>FieldHint</code> and{" "}
        <code>FieldError</code> forward native attributes. The file also
        exports a standalone <code>Label</code> for use beside a Checkbox or
        radio item.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          <code>FieldLabel</code> points at the control, so clicking it
          focuses the control.
        </li>
        <li>
          The control&apos;s <code>aria-describedby</code> lists the hint,
          plus the error while invalid.
        </li>
        <li>
          <code>FieldControl</code> adds no DOM of its own; it merges
          attributes onto its child.
        </li>
      </ul>

      <Pager
        prev={{ title: "Empty State", path: "/docs/components/empty-state" }}
        next={{ title: "File Upload", path: "/docs/components/file-upload" }}
      />
    </>
  );
}
