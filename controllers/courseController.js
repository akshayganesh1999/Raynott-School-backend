const Course = require("../models/Course");

const createCourse = (req, res) => {
    const { name, code, department, description, teacher } = req.body;

    if (!name || !code || !department) {
        res.status(400);
        return res.json({ message: "Name, code and department are required" });
    }

    Course.create({
        name,
        code,
        department,
        description,
        teacher
    })
        .then((course) => res.status(201).json(course))
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

const getCourses = (req, res) => {
    Course.find()
        .populate("teacher", "name email")
        .then((courses) => res.json(courses))
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

const enrollStudent = (req, res) => {
    const { id } = req.params; // course id
    const studentId = req.user._id;

    Course.findById(id)
        .then((course) => {
            if (!course) {
                res.status(404);
                return res.json({ message: "Course not found" });
            }

            if (!course.students.includes(studentId)) {
                course.students.push(studentId);
            }

            course
                .save()
                .then((updated) => res.json(updated))
                .catch((err) => {
                    res.status(500);
                    res.json({ message: err.message });
                });
        })
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

module.exports = { createCourse, getCourses, enrollStudent };
