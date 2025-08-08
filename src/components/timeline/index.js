

import { useTimeline } from '../../hook/useTimeline';
import { useHorizontalScroll } from '../../hook/useHorizontalScroll';
import { Footer as TimelineFooter } from './footer';
import { Header as TimelineHeader } from './header';
import { Body as TimelineBody } from './body';
import { useEffect } from 'react';

const Timeline = ({ data }) => {

    const { addTimelineData, removeTimelineData } = useTimeline();

    useEffect(() => {

        addTimelineData(data)
        return () => { removeTimelineData(); }

    }, [data])

    return (
        <div className="timeline-wrapper">
            <TimelineHeader />
            <TimelineBody />
            <TimelineFooter />
        </div>

    );
};

export default Timeline;
