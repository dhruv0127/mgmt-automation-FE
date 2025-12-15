import type { FC } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { GOD_MODE_URL } from "@mgmt-automation/constants";
import { Button } from "@mgmt-automation/propel/button";
import { mgmt-automationLockup } from "@mgmt-automation/propel/icons";
// assets
import mgmt-automationBackgroundPatternDark from "@/app/assets/auth/background-pattern-dark.svg?url";
import mgmt-automationBackgroundPattern from "@/app/assets/auth/background-pattern.svg?url";
import mgmt-automationTakeOffImage from "@/app/assets/mgmt-automation-takeoff.png?url";

export function InstanceNotReady() {
  const { resolvedTheme } = useTheme();
  const patternBackground = resolvedTheme === "dark" ? mgmt-automationBackgroundPatternDark : mgmt-automationBackgroundPattern;

  return (
    <div className="relative">
      <div className="h-screen w-full overflow-hidden overflow-y-auto flex flex-col">
        <div className="container h-[110px] flex-shrink-0 mx-auto px-5 lg:px-0 flex items-center justify-between gap-5 z-50">
          <div className="flex items-center gap-x-2 py-10">
            <Link href={`/`}>
              <mgmt-automationLockup className="h-7 w-auto text-primary" />
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 z-0">
          <img src={patternBackground} className="w-full h-full object-cover" alt="mgmt-automation background pattern" />
        </div>

        <div className="relative z-10 mb-[110px] flex-grow">
          <div className="h-full w-full relative container px-5 mx-auto flex justify-center items-center">
            <div className="w-auto max-w-2xl relative space-y-8 py-10">
              <div className="relative flex flex-col justify-center items-center space-y-4">
                <h1 className="text-24 font-bold pb-3">Welcome aboard mgmt-automation!</h1>
                <img src={mgmt-automationTakeOffImage} className="object-contain" alt="mgmt-automation Logo" />
                <p className="font-medium text-14 text-placeholder">
                  Get started by setting up your instance and workspace
                </p>
              </div>
              <div>
                <a href={GOD_MODE_URL}>
                  <Button size="xl" className="w-full">
                    Get started
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
