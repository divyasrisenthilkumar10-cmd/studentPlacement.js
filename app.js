const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

/* -------- MongoDB Connection -------- */
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ Error:", err));

/* -------- Schema -------- */
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    department: String,
    cgpa: Number,
    skills: [String],
    placed: Boolean,
    company: String
});

/* -------- Model -------- */
const Student = mongoose.model("Student", studentSchema);

/* -------- Routes -------- */

// 👉 Home Route (check server working)
app.get("/", (req, res) => {
    res.send("🎉 Student Placement API is running...");
});

// 👉 Add Student (POST)
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({ message: "✅ Student Added", student });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 👉 Get All Students
app.get("/students", async (req, res) => {
    try {
        const data = await Student.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 👉 Get Placed Students
app.get("/students/placed", async (req, res) => {
    try {
        const data = await Student.find({ placed: true });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 👉 Update Student
app.put("/students/:name", async (req, res) => {
    try {
        const result = await Student.updateOne(
            { name: req.params.name },
            { $set: req.body }
        );
        res.json({ message: "✅ Updated Successfully", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 👉 Delete Student
app.delete("/students/:name", async (req, res) => {
    try {
        const result = await Student.deleteOne({ name: req.params.name });
        res.json({ message: "✅ Deleted Successfully", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* -------- Server -------- */
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});