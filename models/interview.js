const mongoose = require('mongoose')

const interviewSchema = new mongoose.Schema({
    application: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: true
    },
    type: {
        type: String,
        enum: ['HR', 'Technical', 'Behavioral', 'Final', 'Other'],
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled'],
        default: 'Scheduled'
    },
    notes: {
        type: String,
        trim: true
    }
}, { timestamps: true })

const Interview = mongoose.model('Interview', interviewSchema)

module.exports = Interview