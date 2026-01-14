
import dotenv from "dotenv";
import mongoose from "mongoose";
import { User } from "./models/userSchema.js";

dotenv.config();

const seedDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to database for seeding.");

        const defaultDoctors = [
            {
                firstName: "John",
                lastName: "Doe",
                email: "john.doe@example.com",
                phone: "1234567890",
                nic: "1234",
                dob: "1980-01-01",
                gender: "Male",
                password: "password123",
                role: "Doctor",
                doctorDepartment: "Pediatrics",
                docAvatar: {
                    public_id: "dummy_id_1",
                    url: "https://via.placeholder.com/150",
                },
            },
            {
                firstName: "Jane",
                lastName: "Smith",
                email: "jane.smith@example.com",
                phone: "0987654321",
                nic: "5678",
                dob: "1985-05-05",
                gender: "Female",
                password: "password123",
                role: "Doctor",
                doctorDepartment: "Cardiology",
                docAvatar: {
                    public_id: "dummy_id_2",
                    url: "https://via.placeholder.com/150",
                },
            },
            {
                firstName: "Emily",
                lastName: "Davis",
                email: "emily.davis@example.com",
                phone: "1122334455",
                nic: "4321",
                dob: "1990-10-10",
                gender: "Female",
                password: "password123",
                role: "Doctor",
                doctorDepartment: "Neurology",
                docAvatar: {
                    public_id: "dummy_id_3",
                    url: "https://via.placeholder.com/150",
                },
            },
        ];

        for (const docData of defaultDoctors) {
            const isRegistered = await User.findOne({ email: docData.email });
            if (!isRegistered) {
                await User.create(docData);
                console.log(`Doctor ${docData.firstName} seeded.`);
            } else {
                console.log(`Doctor ${docData.firstName} already exists.`);
            }
        }

        console.log("Seeding complete.");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding doctors:", error);
        process.exit(1);
    }
};

seedDoctors();
