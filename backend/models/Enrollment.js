import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        status: {
            type: String,
            enum: ["active", "completed", "cancelled"],
            default: "active"
        },

        grades: [
            {
                subject: {
                    type: String,
                    required: true
                },

                mark: {
                    type: Number,
                    min: 0,
                    max: 100,
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

// Prevent duplicate student-course enrollment
enrollmentSchema.index(
    { student: 1, course: 1 },
    { unique: true }
);

const Enrollment = mongoose.model(
    "Enrollment",
    enrollmentSchema
);

export default Enrollment;