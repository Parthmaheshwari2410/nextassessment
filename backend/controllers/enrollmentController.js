import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

export const enrollCourse = async (req, res, next) => {
    try {
        const { courseId } = req.params;
        const studentId = req.user.id;


        const course = await Course.findById(courseId);

        if (!course || !course.isPublished) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const existingEnrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(409).json({
                message: "Already enrolled in this course"
            });
        }

        const totalEnrollments = await Enrollment.countDocuments({
            course: courseId,
            status: { $ne: "cancelled" }
        });

        if (totalEnrollments >= course.capacity) {
            return res.status(400).json({
                message: "Course capacity is full"
            });
        }


        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId
        });

        return res.status(201).json({
            message: "Course enrollment successful",
            enrollment
        });
    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Already enrolled in this course"
            });
        }

        next(error);
    }
};

export const getMyCourses = async (req, res, next) => {
    try {
        const enrollments = await Enrollment.find({
            student: req.user.id,
            status: { $ne: "cancelled" }
        })
            .populate("course", "title description capacity")
            .select("course status createdAt");

        return res.status(200).json({
            enrollments
        });
    } catch (error) {
        next(error);
    }
};