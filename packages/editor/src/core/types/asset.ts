// constants
import type { CORE_EXTENSIONS } from "@/constants/extension";
// mgmt-automation editor imports
import type { TAdditionalEditorAsset } from "@/mgmt-automation-editor/types/asset";

export type TEditorImageAsset = {
  href: string;
  id: string;
  name: string;
  src: string;
  type: CORE_EXTENSIONS.IMAGE | CORE_EXTENSIONS.CUSTOM_IMAGE;
};

export type TEditorAsset = TEditorImageAsset | TAdditionalEditorAsset;
