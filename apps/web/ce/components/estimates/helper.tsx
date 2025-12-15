import type { TEstimateSystemKeys } from "@mgmt-automation/types";
import { EEstimateSystem } from "@mgmt-automation/types";

export const isEstimateSystemEnabled = (key: TEstimateSystemKeys) => {
  switch (key) {
    case EEstimateSystem.POINTS:
      return true;
    case EEstimateSystem.CATEGORIES:
      return true;
    default:
      return false;
  }
};
