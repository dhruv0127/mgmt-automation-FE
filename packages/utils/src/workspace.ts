// mgmt-automation imports
import type { IWorkspace } from "@mgmt-automation/types";

export const orderWorkspacesList = (workspaces: IWorkspace[]): IWorkspace[] =>
  workspaces.sort((a, b) => a.name.localeCompare(b.name));
