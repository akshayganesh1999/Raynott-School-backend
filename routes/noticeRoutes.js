const express = require("express");
const { createNotice, getNotices } = require("../controllers/noticeController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getNotices);
router.post("/", protect, authorizeRoles("admin", "teacher"), createNotice);

module.exports = router;
