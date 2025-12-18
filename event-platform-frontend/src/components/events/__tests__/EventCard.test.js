import React from 'react';
import { render, screen } from '@testing-library/react';
import EventCard from '../EventCard';
import { MemoryRouter } from 'react-router-dom';

// Mock the rsvpAPI used by RSVPButton so tests don't perform network requests
jest.mock('../../../services/api', () => ({
    rsvpAPI: {
        checkRSVP: jest.fn(() => Promise.resolve({ data: { status: null } })),
        rsvpEvent: jest.fn(() => Promise.resolve()),
        cancelRSVP: jest.fn(() => Promise.resolve()),
    },
    default: {}
}));

describe('EventCard', () => {
    const sampleEvent = {
        _id: 'evt1',
        title: 'Sample Event',
        date: new Date().toISOString(),
        location: 'Test Venue',
        capacity: 50,
        rsvpCount: 10,
        availableSpots: 40,
        imageUrl: '/uploads/test.jpg',
        createdBy: { name: 'Alice' }
    };

    test('renders event details and view button', () => {
        render(
            <MemoryRouter>
                <EventCard event={sampleEvent} user={{ id: 'user1' }} />
            </MemoryRouter>
        );

        expect(screen.getByText(/Sample Event/i)).toBeInTheDocument();
        expect(screen.getByText(/Test Venue/i)).toBeInTheDocument();
        expect(screen.getByText(/View Details/i)).toBeInTheDocument();
        // image should have correct src
        const img = screen.getByAltText(/Sample Event/i);
        expect(img).toHaveAttribute('src', expect.stringContaining('/uploads/test.jpg'));
    });
});
