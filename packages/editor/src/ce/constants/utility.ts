// mgmt-automation imports
import type { ADDITIONAL_EXTENSIONS } from "@mgmt-automation/utils";
import { CORE_EXTENSIONS } from "@mgmt-automation/utils";
// mgmt-automation editor imports
import type { ExtensionFileSetStorageKey } from "@/mgmt-automation-editor/types/storage";

export type NodeFileMapType = Partial<
  Record<
    CORE_EXTENSIONS | ADDITIONAL_EXTENSIONS,
    {
      fileSetName: ExtensionFileSetStorageKey;
    }
  >
>;

export const NODE_FILE_MAP: NodeFileMapType = {
  [CORE_EXTENSIONS.IMAGE]: {
    fileSetName: "deletedImageSet",
  },
  [CORE_EXTENSIONS.CUSTOM_IMAGE]: {
    fileSetName: "deletedImageSet",
  },
};
