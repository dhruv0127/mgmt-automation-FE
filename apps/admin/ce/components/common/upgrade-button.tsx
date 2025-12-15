import React from "react";
// icons
import { SquareArrowOutUpRight } from "lucide-react";
// mgmt-automation internal packages
import { getButtonStyling } from "@mgmt-automation/propel/button";
import { cn } from "@mgmt-automation/utils";

export function UpgradeButton() {
  return (
    <a
      href="https://mgmt-automation.so/pricing?mode=self-hosted"
      target="_blank"
      className={cn(getButtonStyling("primary", "base"))}
      rel="noreferrer"
    >
      Upgrade
      <SquareArrowOutUpRight className="h-3.5 w-3.5 p-0.5" />
    </a>
  );
}
