import { USER_TRACKER_ELEMENTS } from "@mgmt-automation/constants";
import { useTranslation } from "@mgmt-automation/i18n";
// ui
import { getButtonStyling } from "@mgmt-automation/propel/button";
import { mgmt-automationLogo } from "@mgmt-automation/propel/icons";
// helpers
import { cn } from "@mgmt-automation/utils";

export function ProductUpdatesFooter() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between flex-shrink-0 gap-4 m-6 mb-4">
      <div className="flex items-center gap-2">
        <a
          href="https://go.mgmt-automation.so/p-docs"
          target="_blank"
          className="text-13 text-secondary hover:text-primary hover:underline underline-offset-1 outline-none"
          rel="noreferrer"
        >
          {t("docs")}
        </a>
        <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current">
          <circle cx={1} cy={1} r={1} />
        </svg>
        <a
          data-ph-element={USER_TRACKER_ELEMENTS.CHANGELOG_REDIRECTED}
          href="https://go.mgmt-automation.so/p-changelog"
          target="_blank"
          className="text-13 text-secondary hover:text-primary hover:underline underline-offset-1 outline-none"
          rel="noreferrer"
        >
          {t("full_changelog")}
        </a>
        <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current">
          <circle cx={1} cy={1} r={1} />
        </svg>
        <a
          href="mailto:support@mgmt-automation.so"
          target="_blank"
          className="text-13 text-secondary hover:text-primary hover:underline underline-offset-1 outline-none"
          rel="noreferrer"
        >
          {t("support")}
        </a>
        <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current">
          <circle cx={1} cy={1} r={1} />
        </svg>
        <a
          href="https://go.mgmt-automation.so/p-discord"
          target="_blank"
          className="text-13 text-secondary hover:text-primary hover:underline underline-offset-1 outline-none"
          rel="noreferrer"
        >
          Discord
        </a>
      </div>
      <a
        href="https://mgmt-automation.so/pages"
        target="_blank"
        className={cn(
          getButtonStyling("secondary", "base"),
          "flex gap-1.5 items-center text-center font-medium hover:underline underline-offset-2 outline-none"
        )}
        rel="noreferrer"
      >
        <mgmt-automationLogo className="h-4 w-auto text-primary" />
        {t("powered_by_mgmt-automation_pages")}
      </a>
    </div>
  );
}
