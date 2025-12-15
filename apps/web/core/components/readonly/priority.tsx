import { observer } from "mobx-react";
// mgmt-automation imports
import { ISSUE_PRIORITIES } from "@mgmt-automation/constants";
import { useTranslation } from "@mgmt-automation/i18n";
import { PriorityIcon } from "@mgmt-automation/propel/icons";
import type { TIssuePriorities } from "@mgmt-automation/types";
import { cn } from "@mgmt-automation/utils";

export type TReadonlyPriorityProps = {
  className?: string;
  hideIcon?: boolean;
  value: TIssuePriorities | undefined | null;
  placeholder?: string;
};

export const ReadonlyPriority = observer(function ReadonlyPriority(props: TReadonlyPriorityProps) {
  const { className, hideIcon = false, value, placeholder } = props;

  const { t } = useTranslation();
  const priorityDetails = ISSUE_PRIORITIES.find((p) => p.key === value);

  return (
    <div className={cn("flex items-center gap-1 text-13", className)}>
      {!hideIcon && <PriorityIcon priority={value ?? "none"} size={12} className="flex-shrink-0" withContainer />}
      <span className="flex-grow truncate">{priorityDetails?.title ?? placeholder ?? t("common.none")}</span>
    </div>
  );
});
