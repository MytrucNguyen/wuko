import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/registry/default/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarNav,
} from "@/registry/default/ui/navbar";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Navbar className="static rounded-lg border">
      <NavbarBrand>Acme</NavbarBrand>
      <NavbarNav>
        <NavbarLink href="#" active>
          Overview
        </NavbarLink>
        <NavbarLink href="#">Projects</NavbarLink>
        <NavbarLink href="#">Settings</NavbarLink>
      </NavbarNav>
      <NavbarActions>
        <Button size="sm">New project</Button>
      </NavbarActions>
    </Navbar>
  ),
};
