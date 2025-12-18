const express = require('express');
const router = express.Router();
const rsvpController = require('../controllers/rsvpController');
const auth = require('../middleware/auth');

// Create RSVP
router.post('/', auth, rsvpController.createRSVP);

// Get RSVPs for an event
router.get('/event/:eventId', auth, rsvpController.getRSVPsForEvent);

// Cancel RSVP
router.delete('/:id', auth, rsvpController.cancelRSVP);

module.exports = router;
