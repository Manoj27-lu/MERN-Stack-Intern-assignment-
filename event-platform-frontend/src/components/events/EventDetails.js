import React from 'react'

export default function EventDetails({ event }) {
    if (!event) return <div>Event not found</div>
    return (
        <div>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <p>{event.location}</p>
        </div>
    )
}
