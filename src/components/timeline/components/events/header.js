import { format } from "date-fns"
import { useTimeline } from "../../../../hook/useTimeline"


export const Header = () => {

    const { dateRange, totalDays } = useTimeline();

    return (
        <div
            className="timeline-header"
            style={{ minWidth: `${totalDays * 60}px` }}
        >
            {dateRange.map((date, idx) => (
                <div key={idx} className="timeline-day">
                    {format(date, 'dd/MM')}
                </div>
            ))}
        </div>
    )
}