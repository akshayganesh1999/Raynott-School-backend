const express = require("express");
const {
    createAssignment,
    getAssignmentsByCourse,
    getTeacherAssignments,
} = require("../controllers/assignmentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("teacher"), getTeacherAssignments); // <-- NEW ROUTE

router.post("/", protect, authorizeRoles("teacher"), createAssignment);

router.get("/course/:courseId", protect, getAssignmentsByCourse);

module.exports = router;