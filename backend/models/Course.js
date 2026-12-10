import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        capacity: {
            type: Number,
            required: true,
            min: 1
        },

        instructor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        isPublished: {
            type: Boolean,
            default: true
        },

        content: [
            {
                title: String,
                description: String
            }
        ]
    },
    {
        timestamps: true
    }
);

const Course = mongoose.model("Course", courseSchema);

export default Course;