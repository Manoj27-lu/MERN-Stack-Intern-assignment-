import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { eventsAPI } from '../services/api';
import EventCard from '../components/events/EventCard';
import { Row, Col } from 'react-bootstrap';

const MyEventsPage = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyEvents = async () => {
            try {
                const res = await eventsAPI.getMyEvents();
                setEvents(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchMyEvents();
    }, []);

    return (
        <div>
            <h1>My Events</h1>
            <p className="lead">Events you've created</p>

            {loading ? (
                <p>Loading your events...</p>
            ) : events.length === 0 ? (
                <p>You haven't created any events yet.</p>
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

export default MyEventsPage;
