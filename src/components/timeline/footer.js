import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTimeline } from "../../hook/useTimeline";



export const Footer = () => {

    const { scrollLeft, scrollRight } = useTimeline();

    return (
        <div className="timeline-footer">
            <div className="timeline-controls">
                <button onClick={scrollLeft} aria-label="Scroll Left" className="arrow-button"><ChevronLeft /></button>
                <button onClick={scrollRight} aria-label="Scroll Right" className="arrow-button"><ChevronRight /></button>
            </div>
        </div>
    )
}