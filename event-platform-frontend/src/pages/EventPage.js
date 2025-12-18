import React from 'react'
import EventDetails from '../components/events/EventDetails'

export default function EventPage() {
    const event = null
    return (
        <div>
            <h1>Event</h1>
            <EventDetails event={event} />
        </div>
    )
}
