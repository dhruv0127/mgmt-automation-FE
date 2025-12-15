import React from "react";
import Link from "next/link";
import { mgmt-automationLockup } from "@mgmt-automation/propel/icons";

export function AuthHeader() {
  return (
    <div className="flex items-center justify-between gap-6 w-full flex-shrink-0 sticky top-0">
      <Link href="/">
        <mgmt-automationLockup height={20} width={95} className="text-primary" />
      </Link>
    </div>
  );
}
