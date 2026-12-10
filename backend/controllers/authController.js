import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import { z } from "zod";

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["student", "instructor"]).optional()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
});

export const register = async (req, res, next) => {
    try {
        const data = registerSchema.parse(req.body);

        const existingStudent = await Student.findOne({
            email: data.email
        });

        if (existingStudent) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const student = await Student.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role || "student"
        });

        const token = generateToken(student);

        return res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const data = loginSchema.parse(req.body);

        const student = await Student.findOne({
            email: data.email
        }).select("+password");

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            student.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = generateToken(student);

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });
    } catch (error) {
        next(error);
    }
};