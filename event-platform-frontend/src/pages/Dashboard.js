import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { eventsAPI } from '../services/api';
import EventCard from '../components/events/EventCard';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await eventsAPI.getAllEvents();
                setEvents(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const handleCreateEvent = () => {
        navigate('/events/new');
    };

    return (
        <div>
            <Row className="mb-4">
                <Col>
                    <h1>Event Dashboard</h1>
                    <p className="lead">Welcome, {user?.name}!</p>
                </Col>
                <Col className="text-end">
                    <Button variant="primary" onClick={handleCreateEvent}>
                        Create New Event
                    </Button>
                </Col>
            </Row>

            {loading ? (
                <p>Loading events...</p>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {events.map(event => (
                        <Col key={event._id}>
                            <EventCard event={event} user={user} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default Dashboard;
