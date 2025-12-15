// assets
import { useTranslation } from "@mgmt-automation/i18n";
import packageJson from "package.json";

export function mgmt-automationVersionNumber() {
  const { t } = useTranslation();
  return (
    <span>
      {t("version")}: v{packageJson.version}
    </span>
  );
}
