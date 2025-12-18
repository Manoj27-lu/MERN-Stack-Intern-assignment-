import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { rsvpAPI } from '../../services/api';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';

const RSVPButton = ({ eventId, availableSpots }) => {
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [status, setStatus] = useState(null);

    React.useEffect(() => {
        const checkRSVPStatus = async () => {
            try {
                const res = await rsvpAPI.checkRSVP(eventId);
                setStatus(res.data.status);
            } catch (err) {
                console.error(err);
            }
        };

        if (user) {
            checkRSVPStatus();
        }
    }, [eventId, user]);

    const handleRSVP = async (newStatus) => {
        setLoading(true);
        setError(null);

        try {
            await rsvpAPI.rsvpEvent(eventId, newStatus);
            setStatus(newStatus);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to RSVP');
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        setLoading(true);
        setError(null);

        try {
            await rsvpAPI.cancelRSVP(eventId);
            setStatus(null);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to cancel RSVP');
            setLoading(false);
        }
    };

    if (!user) {
        return null;
    }

    if (loading) {
        return (
            <Button variant="primary" disabled>
                <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                />
                <span className="visually-hidden">Loading...</span>
            </Button>
        );
    }

    if (error) {
        return <Alert variant="danger">{error}</Alert>;
    }

    if (status === 'going') {
        return (
            <div>
                <Button variant="success" disabled className="me-2">
                    Going
                </Button>
                <Button variant="outline-secondary" onClick={handleCancel}>
                    Cancel
                </Button>
            </div>
        );
    }

    if (status === 'not_going') {
        return (
            <div>
                <Button variant="outline-secondary" disabled className="me-2">
                    Not Going
                </Button>
                <Button
                    variant="primary"
                    onClick={() => handleRSVP('going')}
                    disabled={availableSpots <= 0}
                >
                    {availableSpots <= 0 ? 'Event Full' : 'RSVP Going'}
                </Button>
            </div>
        );
    }

    return (
        <Button
            variant="primary"
            onClick={() => handleRSVP('going')}
            disabled={availableSpots <= 0}
        >
            {availableSpots <= 0 ? 'Event Full' : 'RSVP Going'}
        </Button>
    );
};

export default RSVPButton;
