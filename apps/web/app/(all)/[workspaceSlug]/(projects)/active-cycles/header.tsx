import { observer } from "mobx-react";
import { useTranslation } from "@mgmt-automation/i18n";
// ui
import { CycleIcon } from "@mgmt-automation/propel/icons";
import { Breadcrumbs, Header } from "@mgmt-automation/ui";
// components
import { BreadcrumbLink } from "@/components/common/breadcrumb-link";
// mgmt-automation web components
import { UpgradeBadge } from "@/mgmt-automation-web/components/workspace/upgrade-badge";

export const WorkspaceActiveCycleHeader = observer(function WorkspaceActiveCycleHeader() {
  const { t } = useTranslation();
  return (
    <Header>
      <Header.LeftItem>
        <Breadcrumbs>
          <Breadcrumbs.Item
            component={
              <BreadcrumbLink
                label={t("active_cycles")}
                icon={<CycleIcon className="h-4 w-4 text-tertiary rotate-180" />}
              />
            }
          />
        </Breadcrumbs>
        <UpgradeBadge size="md" />
      </Header.LeftItem>
    </Header>
  );
});
