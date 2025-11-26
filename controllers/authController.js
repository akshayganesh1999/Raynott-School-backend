const jwt = require("jsonwebtoken");
const User = require("../models/User");

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const registerUser = (req, res) => {
    const { name, email, password, role, department, enrollmentNumber, designation } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        return res.json({ message: "Please provide all required fields" });
    }

    User.findOne({ email }).then((userExists) => {
        if (userExists) {
            res.status(400);
            return res.json({ message: "User already exists" });
        }

        User.create({
            name,
            email,
            password,
            role: role,
            department,
            enrollmentNumber,
            designation
        })
            .then((user) => {
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: generateToken(user._id, user.role)
                });
            })
            .catch((err) => {
                res.status(500);
                res.json({ message: err.message });
            });
    });
};

const loginUser = (req, res) => {
    const { email, password } = req.body;

    User.findOne({ email }).then((user) => {
        if (!user) {
            res.status(401);
            return res.json({ message: "Invalid email or password" });
        }

        user.matchPassword(password).then((isMatch) => {
            if (!isMatch) {
                res.status(401);
                return res.json({ message: "Invalid email or password" });
            }

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role)
            });
        });
    });
};

const getMe = (req, res) => {
    res.json(req.user);
};

module.exports = { registerUser, loginUser, getMe };
