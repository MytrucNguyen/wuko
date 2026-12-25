import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DateRangePickerExample } from "@/app/docs/components/date-range-picker/date-range-picker-example";
import { DateRangePicker } from "@/registry/default/ui/date-range-picker";

const meta = {
  title: "Components/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DateRangePickerExample />,
};
