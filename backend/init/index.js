const mongoose = require('mongoose');
const initData = require("./data.js");
const Student = require("../models/student.js");
const Teacher = require("../models/teacher.js");

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/cec-attendece');
    console.log("Connected to MongoDB");
    await Student.deleteMany({});
    await Student.insertMany(initData.data);
    await Teacher.deleteMany({});
    await Teacher.insertMany(initData.teacherData);
    console.log("Sample data inserted successfully!");
    await mongoose.connection.close();
}

main().catch(err => console.log("Error: " + err));
