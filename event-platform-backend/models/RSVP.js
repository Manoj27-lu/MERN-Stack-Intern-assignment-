const mongoose = require('mongoose');

const RSVPSchema = new mongoose.Schema({
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['going', 'interested', 'not-going'], default: 'going' },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('RSVP', RSVPSchema);
