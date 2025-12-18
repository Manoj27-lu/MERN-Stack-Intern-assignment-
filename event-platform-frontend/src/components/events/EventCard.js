import React from 'react'

export default function EventCard({ event }) {
    return (
        <div className="event-card">
            <h3>{event?.title || 'Untitled'}</h3>
            <p>{event?.description || ''}</p>
            <small>{event?.date ? new Date(event.date).toLocaleString() : ''}</small>
        </div>
    )
}
