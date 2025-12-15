import { observer } from "mobx-react";
// mgmt-automation imports
import type { IWorkItemFilterInstance } from "@mgmt-automation/shared-state";
import type { TWorkItemFilterExpression, TWorkItemFilterProperty } from "@mgmt-automation/types";
// components
import type { TFiltersRowProps } from "@/components/rich-filters/filters-row";
import { FiltersRow } from "@/components/rich-filters/filters-row";

type TWorkItemFiltersRowProps = TFiltersRowProps<TWorkItemFilterProperty, TWorkItemFilterExpression> & {
  filter: IWorkItemFilterInstance;
};

export const WorkItemFiltersRow = observer(function WorkItemFiltersRow(props: TWorkItemFiltersRowProps) {
  return <FiltersRow {...props} />;
});
