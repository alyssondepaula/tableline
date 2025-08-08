import { useContext } from "react";
import { TimelineContext } from "../context/timelineContext";

export function useTimeline() {
  const context = useContext(TimelineContext);
  if (!context) {
    throw new Error("useTimeLineContext must be used within a TimelineProvider");
  }

  return context;
}