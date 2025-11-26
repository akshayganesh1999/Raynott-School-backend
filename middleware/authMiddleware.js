const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = (req, res, next) => {
    let token = null;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        res.status(401);
        return res.json({ message: "Not authorized, no token" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err || !decoded) {
            res.status(401);
            return res.json({ message: "Not authorized, token failed" });
        }

        User.findById(decoded.id)
            .select("-password")
            .then((user) => {
                if (!user) {
                    res.status(401);
                    return res.json({ message: "User not found" });
                }
                req.user = user;
                next();
            })
            .catch(() => {
                res.status(401);
                res.json({ message: "Not authorized" });
            });
    });
};

const authorizeRoles = (...roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        res.status(403);
        return res.json({ message: "Forbidden: insufficient role" });
    }
    next();
};

module.exports = { protect, authorizeRoles };