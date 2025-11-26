const Notice = require("../models/Notice");

const createNotice = (req, res) => {
    const { title, body, audience } = req.body;

    if (!title) {
        res.status(400);
        return res.json({ message: "Title is required" });
    }

    Notice.create({
        title,
        body,
        audience: audience || "all",
        createdBy: req.user._id
    })
        .then((notice) => res.status(201).json(notice))
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

const getNotices = (req, res) => {
    const role = req.user ? req.user.role : "guest";

    let filter = {};
    if (role === "student") filter = { audience: { $in: ["all", "students"] } };
    if (role === "teacher") filter = { audience: { $in: ["all", "teachers"] } };

    Notice.find(filter)
        .sort({ createdAt: -1 })
        .then((notices) => res.json(notices))
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

module.exports = { createNotice, getNotices };
