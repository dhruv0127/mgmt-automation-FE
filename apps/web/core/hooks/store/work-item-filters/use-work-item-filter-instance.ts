// mgmt-automation imports
import type { IWorkItemFilterInstance } from "@mgmt-automation/shared-state";
import type { EIssuesStoreType } from "@mgmt-automation/types";
// local imports
import { useWorkItemFilters } from "./use-work-item-filters";

export const useWorkItemFilterInstance = (
  entityType: EIssuesStoreType,
  entityId: string | undefined
): IWorkItemFilterInstance | undefined => {
  const { getFilter } = useWorkItemFilters();
  return entityId ? getFilter(entityType, entityId) : undefined;
};
