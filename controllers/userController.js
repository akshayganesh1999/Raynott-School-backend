const User = require("../models/User");

const getUsers = (req, res) => {
    User.find()
        .select("-password")
        .then((users) => res.json(users))
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

const updateUserRole = (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    User.findByIdAndUpdate(id, { role }, { new: true })
        .select("-password")
        .then((user) => {
            if (!user) {
                res.status(404);
                return res.json({ message: "User not found" });
            }
            res.json(user);
        })
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

const deleteUser = (req, res) => {
    const { id } = req.params;

    User.findByIdAndDelete(id)
        .then((user) => {
            if (!user) {
                res.status(404);
                return res.json({ message: "User not found" });
            }
            res.json({ message: "User removed" });
        })
        .catch((err) => {
            res.status(500);
            res.json({ message: err.message });
        });
};

module.exports = { getUsers, updateUserRole, deleteUser };
