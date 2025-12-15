import { ArchiveIcon, Earth, Lock } from "lucide-react";
import { EPageAccess } from "@mgmt-automation/constants";
import type { TPage } from "@mgmt-automation/types";

export function PageAccessIcon(page: TPage) {
  return (
    <div>
      {page.archived_at ? (
        <ArchiveIcon className="h-2.5 w-2.5 text-tertiary" />
      ) : page.access === EPageAccess.PUBLIC ? (
        <Earth className="h-2.5 w-2.5 text-tertiary" />
      ) : (
        <Lock className="h-2.5 w-2.5 text-tertiary" />
      )}
    </div>
  );
}
