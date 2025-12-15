import type { FC } from "react";
// mgmt-automation types
import type { TIssueServiceType, TWorkItemWidgets } from "@mgmt-automation/types";

export type TWorkItemAdditionalWidgetModalsProps = {
  hideWidgets: TWorkItemWidgets[];
  issueServiceType: TIssueServiceType;
  projectId: string;
  workItemId: string;
  workspaceSlug: string;
};

export function WorkItemAdditionalWidgetModals(_props: TWorkItemAdditionalWidgetModalsProps) {
  return null;
}
