const express = require("express");
const app = express();
const mongoose = require('mongoose');
const Student = require("./models/student.js");
const Teacher = require("./models/teacher.js");

const path = require("path");
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');

app.use(methodOverride('_method'));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../frontend/views"));
app.engine('ejs', ejsMate);
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend/public')));

main().then(() => {
    console.log("Connected to MongoDB successfully");
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/cec-attendece');
}

let port = 1009;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
