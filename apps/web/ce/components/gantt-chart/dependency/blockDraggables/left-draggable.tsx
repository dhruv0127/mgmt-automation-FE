import type { RefObject } from "react";
import type { IGanttBlock } from "@mgmt-automation/types";

type LeftDependencyDraggableProps = {
  block: IGanttBlock;
  ganttContainerRef: RefObject<HTMLDivElement>;
};

export function LeftDependencyDraggable(props: LeftDependencyDraggableProps) {
  return <></>;
}
