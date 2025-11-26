const express = require("express");
const { createCourse, getCourses, enrollStudent } = require("../controllers/courseController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getCourses);

router.post("/", protect, authorizeRoles("admin", "teacher"), createCourse);

router.post("/:id/enroll", protect, authorizeRoles("student"), enrollStudent);

module.exports = router;
