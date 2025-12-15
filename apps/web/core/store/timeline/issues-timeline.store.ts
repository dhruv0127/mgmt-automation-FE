import { autorun } from "mobx";
// mgmt-automation-web
import type { RootStore } from "@/mgmt-automation-web/store/root.store";
import type { IBaseTimelineStore } from "@/mgmt-automation-web/store/timeline/base-timeline.store";
import { BaseTimeLineStore } from "@/mgmt-automation-web/store/timeline/base-timeline.store";

export interface IIssuesTimeLineStore extends IBaseTimelineStore {
  isDependencyEnabled: boolean;
}

export class IssuesTimeLineStore extends BaseTimeLineStore implements IIssuesTimeLineStore {
  constructor(_rootStore: RootStore) {
    super(_rootStore);

    autorun(() => {
      const getIssueById = this.rootStore.issue.issues.getIssueById;
      this.updateBlocks(getIssueById);
    });
  }
}
