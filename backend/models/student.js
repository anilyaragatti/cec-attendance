const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    rollNumber: {
        type: Number,
        required: true
    },

    usn: {
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    section: {
        type: String,
        required: true
    },

    phone: {
        type: String
    },

    parentPhone: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
