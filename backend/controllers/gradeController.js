import Enrollment from "../models/Enrollment.js";

export const getStudentGrades = async (req, res, next) => {
    try {
        const requestedStudentId = req.params.studentId;

        if (
            req.user.role === "student" &&
            req.user.id !== requestedStudentId
        ) {
            return res.status(403).json({
                message: "You cannot access another student's grades"
            });
        }

        if (!["student", "instructor", "admin"].includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        let enrollments = await Enrollment.find({
            student: requestedStudentId
        })
            .populate("course", "title")
            .select("grades course student");

        if (req.user.role === "instructor") {
            enrollments = enrollments.filter((enrollment) => {
                return enrollment.course !== null;
            });

            const Course = (await import("../models/Course.js")).default;

            const courseIds = enrollments.map((item) => item.course._id);

            const ownedCourses = await Course.find({
                _id: { $in: courseIds },
                instructor: req.user.id
            }).select("_id");

            const allowedIds = new Set(
                ownedCourses.map((course) => course._id.toString())
            );

            enrollments = enrollments.filter((item) =>
                allowedIds.has(item.course._id.toString())
            );
        }

        const grades = enrollments.map((enrollment) => ({
            course: enrollment.course.title,
            grades: enrollment.grades
        }));

        return res.status(200).json({
            grades
        });
    } catch (error) {
        next(error);
    }
};