"use client";

import { useState } from "react";

import { Button } from "@/registry/default/ui/button";
import {
  Field,
  FieldControl,
  FieldHint,
  FieldLabel,
  Label,
} from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";
import { Separator } from "@/registry/default/ui/separator";
import { Textarea } from "@/registry/default/ui/textarea";
import { Toaster, toast } from "@/registry/default/ui/toast";
import { Toggle } from "@/registry/default/ui/toggle";

export function SettingsExample() {
  const [digest, setDigest] = useState(true);
  const [mentions, setMentions] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        toast.success("Settings saved");
      }}
      className="mx-auto w-full max-w-md space-y-8"
    >
      <section aria-labelledby="profile-heading" className="space-y-4">
        <h3
          id="profile-heading"
          className="text-base font-semibold text-wuko-heading"
        >
          Profile
        </h3>
        <Input label="Display name" defaultValue="Sam Rivera" />
        <Textarea
          label="Bio"
          rows={3}
          hint="Shown on your public profile."
          defaultValue="Designs and builds internal tools."
        />
        <Field>
          <FieldLabel>Time zone</FieldLabel>
          <Select defaultValue="utc">
            <FieldControl>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
            </FieldControl>
            <SelectContent>
              <SelectItem value="pst">Pacific Time</SelectItem>
              <SelectItem value="est">Eastern Time</SelectItem>
              <SelectItem value="utc">UTC</SelectItem>
            </SelectContent>
          </Select>
          <FieldHint>Used for due dates and reminders.</FieldHint>
        </Field>
      </section>

      <Separator />

      <section aria-labelledby="notify-heading" className="space-y-4">
        <h3
          id="notify-heading"
          className="text-base font-semibold text-wuko-heading"
        >
          Notifications
        </h3>
        {/* Toggle is inline, so stack them explicitly. */}
        <div className="flex flex-col items-start gap-3">
          <Toggle checked={digest} onChange={setDigest} label="Weekly digest" />
          <Toggle
            checked={mentions}
            onChange={setMentions}
            label="Email me when I am mentioned"
          />
        </div>
        <div className="space-y-2.5">
          <div id="frequency-label" className="text-[13px] font-medium text-wuko-heading">
            Send notifications
          </div>
          <RadioGroup defaultValue="daily" aria-labelledby="frequency-label">
            <div className="flex items-center gap-2.5">
              <RadioGroupItem value="now" id="frequency-now" />
              <Label htmlFor="frequency-now">As they happen</Label>
            </div>
            <div className="flex items-center gap-2.5">
              <RadioGroupItem value="daily" id="frequency-daily" />
              <Label htmlFor="frequency-daily">Once a day</Label>
            </div>
          </RadioGroup>
        </div>
      </section>

      <div className="flex justify-end gap-2">
        <Button type="reset" variant="ghost">
          Cancel
        </Button>
        <Button type="submit">Save changes</Button>
      </div>
      <Toaster />
    </form>
  );
}
