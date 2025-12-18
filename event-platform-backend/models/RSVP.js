const mongoose = require('mongoose');

const RSVPSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'event',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
    status: {
        type: String,
        enum: ['going', 'not_going'],
        default: 'going',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

// Ensure unique compound index on (event, user)
RSVPSchema.index({ event: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('rsvp', RSVPSchema);
