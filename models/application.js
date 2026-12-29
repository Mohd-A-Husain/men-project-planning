const mongoose = require("mongoose")

const applicationSchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true,
        trim: true,
    },

    jobTitle: {
        type: String,
        required: true,
        trim: true,
    },

    status: {
        type: String,
        enum: [
            'Saved',
            'Applied',
            'Screening',
            'Interview',
            'Offer',
            'Accepted',
            'Rejected',
            'Withdrawn'
        ],
        default: 'Saved'
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    location:{
        type:String,
        trim:true,
    },
    employmentType:{
        type:String,
        enum:[
        'Full-time',
        'Part-time',
        'Contract',
        'Internship',
        'Freelance'
        ],
    },
    workplaceType:{
        type: String,
        enum: [
        'On-site',
        'Remote',
        'Hybrid'
    ],
    },
    salary:{
        type:Number,
        min:0
    },
    jobUrl:{
        type:String,
        trim:true,
    },
    applicationDate:{
        type:Date,
    },
    notes:{
        type:String,
        trim:true
    }

}, { timestamps: true })

const Application = mongoose.model('Application', applicationSchema)

module.exports = Application