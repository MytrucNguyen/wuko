import type { Meta, StoryObj } from "@storybook/nextjs-vite";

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

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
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
  ),
};

export const Invalidstate: Story = {
  render: () => (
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
  ),
};
