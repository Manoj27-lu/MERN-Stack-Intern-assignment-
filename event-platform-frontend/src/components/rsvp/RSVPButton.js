import React from 'react'

export default function RSVPButton({ onClick, status = 'going' }) {
    return (
        <button onClick={onClick}>{status === 'going' ? 'Going' : 'RSVP'}</button>
    )
}
