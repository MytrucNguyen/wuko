import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DatePickerExample } from "@/app/docs/components/date-picker/date-picker-example";
import { DatePicker } from "@/registry/default/ui/date-picker";

const meta = {
  title: "Components/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DatePickerExample />,
};
