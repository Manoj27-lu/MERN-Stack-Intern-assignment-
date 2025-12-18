const express = require('express');
const router = express.Router();
const rsvpController = require('../controllers/rsvpController');
const auth = require('../middleware/auth');

// RSVP for an event
router.post('/:id', auth, rsvpController.rsvpEvent);

// Cancel RSVP (for current user)
router.delete('/:id', auth, rsvpController.cancelRSVP);

// Get RSVPs for current user
router.get('/user', auth, rsvpController.getUserRSVPs);

// Check RSVP status for an event for current user
router.get('/check/:id', auth, rsvpController.checkRSVP);

module.exports = router;
