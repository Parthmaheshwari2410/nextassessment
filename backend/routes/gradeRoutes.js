import express from "express";

import { getStudentGrades } from "../controllers/gradeController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/:studentId",
    authMiddleware,
    getStudentGrades
);

export default router;