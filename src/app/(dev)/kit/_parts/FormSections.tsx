"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox, Radio, Switch } from "@/components/ui/Choice";
import { ChoiceCardGroup } from "@/components/ui/ChoiceCard";
import { PasswordChecklist } from "@/components/ui/PasswordChecklist";
import { UserRound, Wrench } from "lucide-react";
import { KitRow, KitSection } from "./KitSection";

export function FormSections() {
  const [role, setRole] = useState("customer");

  return (
    <KitSection id="forms" title="Form controls">
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Full name" placeholder="Rahim Uddin" required helperText="As it appears on your NID." />
        <Input label="Email" type="email" defaultValue="rahim@fixmate" error="Enter an email like name@example.com." />
        <Input label="Search" leadingIcon={<Search />} placeholder="What needs fixing?" />
        <Input label="Technician" defaultValue="Karim Ullah" disabled helperText="Set by the service." />
        <Select label="Category" defaultValue="AC">
          <option value="AC">Air conditioner</option>
          <option value="Refrigerator">Refrigerator</option>
        </Select>
        <Input label="Large field" size="lg" placeholder="Used in prominent forms" />
        <Textarea
          fieldClassName="md:col-span-2"
          label="What is wrong?"
          placeholder="The fridge stopped cooling yesterday and the compressor clicks every few minutes."
        />
      </div>
      <KitRow label="Checkboxes">
        <Checkbox label="Home visit" defaultChecked />
        <Checkbox label="Shop drop-off" description="Bring the device to the technician" />
        <Checkbox label="Unavailable" disabled />
      </KitRow>
      <KitRow label="Radio group">
        <fieldset className="flex flex-wrap gap-x-6">
          <legend className="sr-only">Account type</legend>
          <Radio name="kit-role" label="Customer" defaultChecked />
          <Radio name="kit-role" label="Technician" />
        </fieldset>
      </KitRow>
      <ChoiceCardGroup
        name="kit-choice"
        legend="Choice cards (role picker)"
        value={role}
        onValueChange={setRole}
        options={[
          { value: "customer", title: "I need a repair", description: "Book technicians and track your jobs.", icon: <UserRound /> },
          { value: "technician", title: "I fix things", description: "List services and take repair requests.", icon: <Wrench /> },
        ]}
      />
      <KitRow label="Password checklist: partly met">
        <PasswordChecklist value="fixmate" />
      </KitRow>
      <KitRow label="Switches">
        <Switch label="Available for bookings" defaultChecked />
        <Switch label="Paused" />
        <Switch label="Locked" disabled />
      </KitRow>
    </KitSection>
  );
}
