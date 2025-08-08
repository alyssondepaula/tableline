

import { createContext, useState } from "react";
import { useHorizontalScroll } from "../hook/useHorizontalScroll";
import { addDays, differenceInDays, isAfter, isBefore, parseISO } from "date-fns";
import { assignLanes } from "../assignLanes";

export const TimelineContext = createContext();

function calculateTimeline(data) {
    console.log("Calculating timeline with data:", !data);
    if (!data) return { minDate: null, maxDate: null, dateRange: [], totalDays: 0 };

    let minDate = null;
    let maxDate = null;

    data.forEach(lane => {
        lane.items.forEach(item => {
            const start = parseISO(item.start);
            const end = parseISO(item.end);

            if (!minDate || isBefore(start, minDate)) minDate = start;
            if (!maxDate || isAfter(end, maxDate)) maxDate = end;
        });
    });

    const totalDays = differenceInDays(maxDate, minDate) + 1;
    const dateRange = Array.from({ length: totalDays }, (_, i) => addDays(minDate, i));

    return { minDate, maxDate, dateRange, totalDays };
}

export function TimelineProvider({ children }) {

    const { ref, scrollLeft, scrollRight } = useHorizontalScroll();
    const [timelineData, setTimelineData] = useState([]);

    const addTimelineData = (data) => {
        setTimelineData(assignLanes(data))
    }

    const removeTimelineData = () => {
        setTimelineData([]);
    }

    const { minDate, dateRange, totalDays } = calculateTimeline(timelineData);

    return (
        <TimelineContext.Provider value={{
            minDate,
            dateRange,
            totalDays,
            ref,
            scrollLeft,
            scrollRight,
            addTimelineData,
            removeTimelineData,
            timelineData
        }}>
            {children}
        </TimelineContext.Provider>
    );
}
