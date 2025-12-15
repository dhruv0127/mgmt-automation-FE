import Link from "next/link";
import { PROJECT_TRACKER_ELEMENTS } from "@mgmt-automation/constants";
import { ChevronRightIcon } from "@mgmt-automation/propel/icons";
import { EPillVariant, Pill, EPillSize } from "@mgmt-automation/propel/pill";
import { ToggleSwitch } from "@mgmt-automation/ui";
import { joinUrlPath } from "@mgmt-automation/utils";
import type { TProperties } from "@/mgmt-automation-web/constants/project/settings/features";

type Props = {
  workspaceSlug: string;
  projectId: string;
  featureItem: TProperties;
  value: boolean;
  handleSubmit: (featureKey: string, featureProperty: string) => void;
  disabled?: boolean;
};

export function ProjectFeatureToggle(props: Props) {
  const { workspaceSlug, projectId, featureItem, value, handleSubmit, disabled } = props;
  return featureItem.href ? (
    <Link href={joinUrlPath(workspaceSlug, "settings", "projects", projectId, "features", featureItem.href)}>
      <div className="flex items-center gap-2">
        <Pill
          variant={value ? EPillVariant.PRIMARY : EPillVariant.DEFAULT}
          size={EPillSize.SM}
          className="border-none rounded-lg"
        >
          {value ? "Enabled" : "Disabled"}
        </Pill>
        <ChevronRightIcon className="h-4 w-4 text-tertiary" />
      </div>
    </Link>
  ) : (
    <ToggleSwitch
      value={value}
      onChange={() => handleSubmit(featureItem.key, featureItem.property)}
      disabled={disabled}
      size="sm"
      data-ph-element={PROJECT_TRACKER_ELEMENTS.TOGGLE_FEATURE}
    />
  );
}
