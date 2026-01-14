import { config } from "dotenv";
import mongoose from "mongoose";
import { User } from "./models/userSchema.js";

config({ path: "./.env" });

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "MERN_HOSPITAL_MS",
        });
        console.log("Connected to database!");

        const adminExists = await User.findOne({ role: "Admin" });
        if (adminExists) {
            console.log("Admin already exists:", adminExists.email);
            process.exit(0);
        }

        const admin = await User.create({
            firstName: "Super",
            lastName: "Admin",
            email: "admin@example.com",
            phone: "1234567890", // 10 digits
            nic: "1234567890123", // 13 digits
            dob: "2000-01-01",
            gender: "Male",
            password: "password123",
            role: "Admin",
        });

        console.log("Admin created successfully:", admin.email);
        process.exit(0);
    } catch (error) {
        console.error("Error seeding admin:", error);
        process.exit(1);
    }
};

seedAdmin();
