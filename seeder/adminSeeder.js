const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedAdmin = async () => {
    const email = "admin@raynottcollege.com";
    const defaultPassword = "Admin@123";

    try {
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Database Seed: Admin user already exists. Skipping creation.");
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(defaultPassword, salt);

        await User.create({
            name: "Raynott College Admin",
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log(`Database Seed: Admin user created successfully.`);
        console.log(`Initial Admin Credentials: Email: ${email}, Password: ${defaultPassword}`);

    } catch (error) {
        console.error("Database Seed Error: Failed to create admin user:", error.message);
    }
};

module.exports = seedAdmin;