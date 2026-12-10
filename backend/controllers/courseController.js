import Course from "../models/Course.js";

export const getCourses = async (req, res, next) => {
    try {
        const courses = await Course.find({
            isPublished: true
        }).select("title description capacity instructor");

        return res.status(200).json({
            courses
        });
    } catch (error) {
        next(error);
    }
};

export const getCourseById = async (req, res, next) => {
    try {
        const course = await Course.findOne({
            _id: req.params.courseId,
            isPublished: true
        }).select("title description capacity instructor content");

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            course
        });
    } catch (error) {
        next(error);
    }
};

// Only course owner instructor can update content
export const updateCourseContent = async (req, res, next) => {
    try {
        const course = await Course.findById(
            req.params.courseId
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot update another instructor's course"
            });
        }

        course.content = req.body.content;

        await course.save();

        return res.status(200).json({
            message: "Course content updated successfully",
            course
        });
    } catch (error) {
        next(error);
    }
};