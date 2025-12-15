// editor
import type { TEmbedConfig } from "@mgmt-automation/editor";
// mgmt-automation types
import type { TSearchEntityRequestPayload, TSearchResponse } from "@mgmt-automation/types";
// mgmt-automation web components
import { IssueEmbedUpgradeCard } from "@/mgmt-automation-web/components/pages";

export type TIssueEmbedHookProps = {
  fetchEmbedSuggestions?: (payload: TSearchEntityRequestPayload) => Promise<TSearchResponse>;
  projectId?: string;
  workspaceSlug?: string;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const useIssueEmbed = (props: TIssueEmbedHookProps) => {
  const widgetCallback = () => <IssueEmbedUpgradeCard />;

  const issueEmbedProps: TEmbedConfig["issue"] = {
    widgetCallback,
  };

  return {
    issueEmbedProps,
  };
};
