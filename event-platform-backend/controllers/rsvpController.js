const RSVP = require('../models/RSVP');

exports.createRSVP = async (req, res) => {
    try {
        const { eventId, status } = req.body;
        if (!eventId) return res.status(400).json({ msg: 'eventId is required' });

        const rsvp = new RSVP({ event: eventId, user: req.user.id, status: status || 'going' });
        await rsvp.save();
        res.status(201).json(rsvp);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getRSVPsForEvent = async (req, res) => {
    try {
        const eventId = req.params.eventId;
        const rsvps = await RSVP.find({ event: eventId }).populate('user', 'name email');
        res.json(rsvps);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.cancelRSVP = async (req, res) => {
    try {
        const rsvp = await RSVP.findById(req.params.id);
        if (!rsvp) return res.status(404).json({ msg: 'RSVP not found' });
        if (rsvp.user.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });

        await rsvp.remove();
        res.json({ msg: 'RSVP cancelled' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
