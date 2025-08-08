import { differenceInDays, parseISO } from "date-fns";
import { useTimeline } from "../../../../hook/useTimeline";


export const Body = () => {

    const { minDate, totalDays, timelineData: data } = useTimeline();

    return (
        <div className="timeline-lanes">
            {data.map((lane) => (
                <div key={lane.name} className="timeline-lane">
                    <div className="timeline-lane-name">{lane.name}</div>
                    <div
                        className="timeline-lane-content"
                        style={{ minWidth: `${totalDays * 60}px` }}
                    >
                        {lane.items.map((item, idx) => {
                            const start = parseISO(item.start);
                            const end = parseISO(item.end);
                            const offset = differenceInDays(start, minDate);
                            const duration = Math.max(differenceInDays(end, start) + 1, 1);
                            const left = offset * 60;
                            const width = duration * 60;

                            return (
                                <div
                                    key={idx}
                                    title={`${item.title} (${item.start} - ${item.end})`}
                                    className="timeline-event"
                                    style={{ left, width }}
                                >
                                    {item.name}
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    )
}