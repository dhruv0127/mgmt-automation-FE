import type { IEditorPropsExtended } from "@mgmt-automation/editor";
import type { TSearchEntityRequestPayload, TSearchResponse } from "@mgmt-automation/types";
import type { TPageInstance } from "@/store/pages/base-page";
import type { EPageStoreType } from "../store";

export type TExtendedEditorExtensionsHookParams = {
  workspaceSlug: string;
  page: TPageInstance;
  storeType: EPageStoreType;
  fetchEntity: (payload: TSearchEntityRequestPayload) => Promise<TSearchResponse>;
  getRedirectionLink: (pageId?: string) => string;
  extensionHandlers?: Map<string, unknown>;
  projectId?: string;
};

export type TExtendedEditorExtensionsConfig = IEditorPropsExtended;

export const useExtendedEditorProps = (
  _params: TExtendedEditorExtensionsHookParams
): TExtendedEditorExtensionsConfig => ({});
