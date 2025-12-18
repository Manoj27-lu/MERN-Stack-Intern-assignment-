import React from 'react'
import EventList from '../components/events/EventList'

export default function Dashboard() {
    const events = []
    return (
        <div>
            <h1>Dashboard</h1>
            <EventList events={events} />
        </div>
    )
}
