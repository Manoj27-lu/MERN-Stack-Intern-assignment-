import React from 'react'
import EventCard from './EventCard'

export default function EventList({ events = [] }) {
    if (!events.length) return <div>No events</div>
    return (
        <div className="event-list">
            {events.map(ev => (
                <EventCard key={ev._id || ev.id} event={ev} />
            ))}
        </div>
    )
}
