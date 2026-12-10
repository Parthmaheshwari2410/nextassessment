const errorMiddleware = (error, req, res, next) => {
    if (error.name === "ZodError") {
        return res.status(400).json({
            message: "Validation failed",
            errors: error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format"
        });
    }

    console.error("Server error:", error.message);

    return res.status(500).json({
        message: "Internal server error"
    });
};

export default errorMiddleware;