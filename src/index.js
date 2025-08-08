import React from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import { assignLanes } from "./assignLanes.js";
import Timeline from "./components/timeline/index.js";
import { TimelineProvider } from "./context/timelineContext.js";


function App() {
  return (
    <div className="app-container">
      <Timeline data={timelineItems} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <TimelineProvider>
    <App />
  </TimelineProvider>
);