

import { Header as EventHeader } from './components/events/header'
import { Body as EventBody } from './components/events/body'
import { useTimeline } from '../../hook/useTimeline'

export const Body = () => {

    const { ref } = useTimeline();

    return (
        <div
            ref={ref}
            className="timeline-scroll-container"
        >

            <EventHeader />
            <EventBody />

        </div>
    )
}