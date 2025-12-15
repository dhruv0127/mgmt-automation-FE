import { Command } from "cmdk";
import { observer } from "mobx-react";
// mgmt-automation imports
import { MODULE_STATUS } from "@mgmt-automation/constants";
import { useTranslation } from "@mgmt-automation/i18n";
import { ModuleStatusIcon } from "@mgmt-automation/propel/icons";
import type { TModuleStatus } from "@mgmt-automation/types";
// local imports
import { PowerKModalCommandItem } from "../../../modal/command-item";

type Props = {
  handleSelect: (data: TModuleStatus) => void;
  value: TModuleStatus;
};

export const PowerKModuleStatusMenu = observer(function PowerKModuleStatusMenu(props: Props) {
  const { handleSelect, value } = props;
  // translation
  const { t } = useTranslation();

  return (
    <Command.Group>
      {MODULE_STATUS.map((status) => (
        <PowerKModalCommandItem
          key={status.value}
          iconNode={<ModuleStatusIcon status={status.value} className="shrink-0 size-3.5" />}
          label={t(status.i18n_label)}
          isSelected={status.value === value}
          onSelect={() => handleSelect(status.value)}
        />
      ))}
    </Command.Group>
  );
});
