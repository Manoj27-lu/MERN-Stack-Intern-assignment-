const RSVP = require('../models/RSVP');
const Event = require('../models/Event');

exports.rsvpEvent = async (req, res) => {
    const { status } = req.body;
    const eventId = req.params.id;
    const userId = req.user.id;

    try {
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }

        const existingRSVP = await RSVP.findOne({ event: eventId, user: userId });

        const session = await RSVP.startSession();
        session.startTransaction();

        try {
            if (existingRSVP) {
                existingRSVP.status = status;
                await existingRSVP.save({ session });

                await session.commitTransaction();
                session.endSession();

                return res.json(existingRSVP);
            }

            if (status === 'going') {
                const currentRSVPCount = await RSVP.countDocuments({
                    event: eventId,
                    status: 'going'
                }).session(session);

                if (currentRSVPCount >= event.capacity) {
                    await session.abortTransaction();
                    session.endSession();
                    return res.status(400).json({ msg: 'Event is at full capacity' });
                }
            }

            const newRSVP = new RSVP({
                event: eventId,
                user: userId,
                status
            });

            await newRSVP.save({ session });

            await session.commitTransaction();
            session.endSession();

            res.json(newRSVP);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            throw err;
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.cancelRSVP = async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user.id;

    try {
        const rsvp = await RSVP.findOneAndDelete({ event: eventId, user: userId });

        if (!rsvp) {
            return res.status(404).json({ msg: 'RSVP not found' });
        }

        res.json({ msg: 'RSVP cancelled' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getUserRSVPs = async (req, res) => {
    try {
        const rsvps = await RSVP.find({ user: req.user.id })
            .populate('event')
            .sort({ createdAt: -1 });

        res.json(rsvps);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.checkRSVP = async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user.id;

    try {
        const rsvp = await RSVP.findOne({ event: eventId, user: userId });

        if (!rsvp) {
            return res.json({ rsvp: false, status: null });
        }

        res.json({ rsvp: true, status: rsvp.status });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
