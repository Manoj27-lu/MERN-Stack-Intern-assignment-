const Event = require('../models/Event');
const RSVP = require('../models/RSVP');

// Get all events with RSVP counts and available spots
exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 }).populate('createdBy', 'name');

        const eventsWithRSVPCount = await Promise.all(
            events.map(async (event) => {
                const rsvpCount = await RSVP.countDocuments({ event: event._id, status: 'going' });
                return {
                    ...event.toObject(),
                    rsvpCount,
                    availableSpots: event.capacity - rsvpCount
                };
            })
        );

        res.json(eventsWithRSVPCount);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get single event by id with RSVP counts
exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('createdBy', 'name');

        if (!event) return res.status(404).json({ msg: 'Event not found' });

        const rsvpCount = await RSVP.countDocuments({ event: event._id, status: 'going' });

        res.json({
            ...event.toObject(),
            rsvpCount,
            availableSpots: event.capacity - rsvpCount
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Create an event
exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location, capacity } = req.body;

        const newEvent = new Event({
            title,
            description,
            date,
            location,
            capacity,
            createdBy: req.user.id,
            imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
        });

        const event = await newEvent.save();
        await event.populate('createdBy', 'name');

        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update an event
exports.updateEvent = async (req, res) => {
    try {
        const { title, description, date, location, capacity } = req.body;

        let event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ msg: 'Event not found' });

        if (event.createdBy.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        const eventFields = {};
        if (title) eventFields.title = title;
        if (description) eventFields.description = description;
        if (date) eventFields.date = date;
        if (location) eventFields.location = location;
        if (capacity) eventFields.capacity = capacity;

        if (req.file) {
            eventFields.imageUrl = `/uploads/${req.file.filename}`;
        }

        event = await Event.findByIdAndUpdate(req.params.id, { $set: eventFields }, { new: true }).populate('createdBy', 'name');

        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete an event
exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ msg: 'Event not found' });

        if (event.createdBy.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await RSVP.deleteMany({ event: req.params.id });
        await Event.findByIdAndRemove(req.params.id);

        res.json({ msg: 'Event removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get events created by logged-in user
exports.getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({ createdBy: req.user.id }).sort({ date: 1 }).populate('createdBy', 'name');

        const eventsWithRSVPCount = await Promise.all(
            events.map(async (event) => {
                const rsvpCount = await RSVP.countDocuments({ event: event._id, status: 'going' });
                return {
                    ...event.toObject(),
                    rsvpCount,
                    availableSpots: event.capacity - rsvpCount
                };
            })
        );

        res.json(eventsWithRSVPCount);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
