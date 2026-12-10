import express from "express";

import {
    getCourses,
    getCourseById,
    updateCourseContent
} from "../controllers/courseController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import allowRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getCourses);

router.get("/:courseId", getCourseById);

router.put(
    "/:courseId/content",
    authMiddleware,
    allowRoles("instructor"),
    updateCourseContent
);

export default router;