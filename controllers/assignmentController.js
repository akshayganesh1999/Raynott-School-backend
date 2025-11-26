const Assignment = require("../models/Assignment");

const createAssignment = async (req, res) => {
    try {
        const teacherId = req.user.id; 
        const { title, description, dueDate, course } = req.body;

        if (!title || !dueDate || !course) {
            return res.status(400).json({ message: "Please provide a title, due date, and course ID." });
        }

        const newAssignment = await Assignment.create({
            title,
            description,
            dueDate,
            course,
            teacher: teacherId
        });
        res.status(201).json(newAssignment);
    } catch (error) {
        console.error("Error creating assignment:", error);
        res.status(500).json({ message: "Server error while creating assignment." });
    }
};

const getTeacherAssignments = async (req, res) => {
    try {
        const teacherId = req.user.id; 
        const assignments = await Assignment.find({ teacher: teacherId }).sort({ dueDate: 1 });
        res.status(200).json(assignments);
    } catch (error) {
        console.error("Error fetching teacher assignments:", error);
        res.status(500).json({ message: "Server error while fetching assignments." });
    }
};


const getAssignmentsByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const teacherId = req.user.id; 

        const assignments = await Assignment.find({ 
            course: courseId, 
            teacher: teacherId 
        }).sort({ dueDate: 1 });

        if (!assignments) {
            return res.status(404).json({ message: `No assignments found for course ID ${courseId}` });
        }

        res.status(200).json(assignments);

    } catch (error) {
        console.error("Error fetching assignments by course:", error);
        res.status(500).json({ message: "Server error while fetching assignments by course." });
    }
};

module.exports = {
    createAssignment,
    getAssignmentsByCourse,
    getTeacherAssignments
};