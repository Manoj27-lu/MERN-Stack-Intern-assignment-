import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { eventsAPI, rsvpAPI } from '../services/api';
import { Button, Card, Row, Col, Form, Alert } from 'react-bootstrap';

const EventPage = () => {
    const { user } = useContext(AuthContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: ''
    });
    const [image, setImage] = useState(null);
    const [rsvpStatus, setRsvpStatus] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await eventsAPI.getEventById(id);
                setEvent(res.data);
                setFormData({
                    title: res.data.title,
                    description: res.data.description,
                    date: new Date(res.data.date).toISOString().slice(0, 16),
                    location: res.data.location,
                    capacity: res.data.capacity
                });

                if (user) {
                    const rsvpRes = await rsvpAPI.checkRSVP(id);
                    setRsvpStatus(rsvpRes.data.status);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id, user]);

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const eventData = new FormData();
        Object.keys(formData).forEach(key => {
            eventData.append(key, formData[key]);
        });
        if (image) {
            eventData.append('image', image);
        }

        try {
            const res = await eventsAPI.updateEvent(id, eventData);
            setEvent(res.data);
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to update event');
        }
    };

    const onDelete = async () => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await eventsAPI.deleteEvent(id);
                navigate('/dashboard');
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to delete event');
            }
        }
    };

    const handleRSVP = async (status) => {
        try {
            await rsvpAPI.rsvpEvent(id, status);
            setRsvpStatus(status);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to RSVP');
        }
    };

    const handleCancelRSVP = async () => {
        try {
            await rsvpAPI.cancelRSVP(id);
            setRsvpStatus(null);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to cancel RSVP');
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading event...</div>;
    }

    if (!event) {
        return <div className="text-center mt-5">Event not found</div>;
    }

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
        <div>
            {error && <Alert variant="danger">{error}</Alert>}

            {editing ? (
                <Card>
                    <Card.Body>
                        <Card.Title>Edit Event</Card.Title>
                        <Form onSubmit={onSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Title</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="description"
                                    value={formData.description}
                                    onChange={onChange}
                                    rows={3}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Date & Time</Form.Label>
                                <Form.Control
                                    type="datetime-local"
                                    name="date"
                                    value={formData.date}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Location</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Capacity</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="capacity"
                                    value={formData.capacity}
                                    onChange={onChange}
                                    min="1"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Event Image</Form.Label>
                                <Form.Control
                                    type="file"
                                    onChange={onImageChange}
                                    accept="image/*"
                                />
                            </Form.Group>

                            <Button variant="primary" type="submit">
                                Update Event
                            </Button>
                            <Button
                                variant="secondary"
                                className="ms-2"
                                onClick={() => setEditing(false)}
                            >
                                Cancel
                            </Button>
                        </Form>
                    </Card.Body>
                </Card>
            ) : (
                <Card>
                    {event.imageUrl && (
                        <Card.Img
                            variant="top"
                            src={`${process.env.REACT_APP_API_URL?.replace('/api', '')}${event.imageUrl}`}
                            alt={event.title}
                        />
                    )}
                    <Card.Body>
                        <Card.Title>{event.title}</Card.Title>
                        <Card.Subtitle className="mb-2 text-muted">
                            {formatDate(event.date)}
                        </Card.Subtitle>
                        <Card.Text>
                            {event.description}
                        </Card.Text>
                        <Row>
                            <Col>
                                <p><strong>Location:</strong> {event.location}</p>
                                <p><strong>Capacity:</strong> {event.rsvpCount || 0}/{event.capacity}</p>
                                <p><strong>Available:</strong> {event.availableSpots || event.capacity}</p>
                            </Col>
                            <Col>
                                <p><strong>Created by:</strong> {event.createdBy.name}</p>
                            </Col>
                        </Row>

                        {user && (
                            <div className="mt-3">
                                {rsvpStatus === 'going' ? (
                                    <div>
                                        <Button variant="success" disabled className="me-2">
                                            Going
                                        </Button>
                                        <Button variant="outline-secondary" onClick={handleCancelRSVP}>
                                            Cancel RSVP
                                        </Button>
                                    </div>
                                ) : rsvpStatus === 'not_going' ? (
                                    <div>
                                        <Button variant="outline-secondary" disabled className="me-2">
                                            Not Going
                                        </Button>
                                        <Button
                                            variant="primary"
                                            onClick={() => handleRSVP('going')}
                                            disabled={event.availableSpots <= 0}
                                        >
                                            {event.availableSpots <= 0 ? 'Event Full' : 'RSVP Going'}
                                        </Button>
                                    </div>
                                ) : (
                                    <Button
                                        variant="primary"
                                        onClick={() => handleRSVP('going')}
                                        disabled={event.availableSpots <= 0}
                                    >
                                        {event.availableSpots <= 0 ? 'Event Full' : 'RSVP Going'}
                                    </Button>
                                )}
                            </div>
                        )}

                        {user && user.id === event.createdBy._id && (
                            <div className="mt-3">
                                <Button
                                    variant="outline-primary"
                                    onClick={() => setEditing(true)}
                                    className="me-2"
                                >
                                    Edit Event
                                </Button>
                                <Button variant="outline-danger" onClick={onDelete}>
                                    Delete Event
                                </Button>
                            </div>
                        )}
                    </Card.Body>
                </Card>
            )}
        </div>
    );
};

export default EventPage;
