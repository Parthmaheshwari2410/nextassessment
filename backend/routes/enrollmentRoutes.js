import express from "express";

import {
    enrollCourse,
    getMyCourses
} from "../controllers/enrollmentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import allowRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
    "/:courseId/enroll",
    authMiddleware,
    allowRoles("student"),
    enrollCourse
);

router.get(
    "/my-courses",
    authMiddleware,
    allowRoles("student"),
    getMyCourses
);

export default router;