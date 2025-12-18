import React from 'react';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import RSVPButton from '../rsvp/RSVPButton';

const EventCard = ({ event, user }) => {
    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <Card className="h-100">
            {event.imageUrl && (
                <Card.Img
                    variant="top"
                    src={`${process.env.REACT_APP_API_URL?.replace('/api', '')}${event.imageUrl}`}
                    alt={event.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                />
            )}
            <Card.Body className="d-flex flex-column">
                <Card.Title>{event.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                    {formatDate(event.date)}
                </Card.Subtitle>
                <Card.Text>
                    <strong>Location:</strong> {event.location}
                    <br />
                    <strong>Capacity:</strong> {event.rsvpCount || 0}/{event.capacity}
                    <br />
                    <strong>Available:</strong> {event.availableSpots || event.capacity}
                </Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <Button as={Link} to={`/events/${event._id}`} variant="outline-primary">
                        View Details
                    </Button>
                    {user && (
                        <RSVPButton
                            eventId={event._id}
                            availableSpots={event.availableSpots || event.capacity}
                        />
                    )}
                </div>
            </Card.Body>
            <Card.Footer className="text-muted">
                Created by: {event.createdBy.name}
            </Card.Footer>
        </Card>
    );
};

export default EventCard;
