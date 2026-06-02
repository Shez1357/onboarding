"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { StepHeader } from "@/components/ui/StepHeader";
import { INDUSTRIES } from "@/types";
import { SetupData } from "@/types";

interface Props {
  data: SetupData;
  update: (p: Partial<SetupData>) => void;
}

export function StepCompany({ data, update }: Props) {
  return (
    <div className="min-w-0">
      <StepHeader
        title="Company basics"
        subtitle="Help Lumi understand your business so every caller gets the right experience."
      />
      <div className="space-y-5 sm:space-y-6 max-w-md">
        <Input
          label="Company name"
          placeholder="Acme Studio"
          value={data.companyName}
          onChange={(e) => update({ companyName: e.target.value })}
        />
        <Select
          label="Industry"
          options={INDUSTRIES}
          value={data.industry}
          onChange={(e) => update({ industry: e.target.value })}
        />
      </div>
    </div>
  );
}