import { useEffect, useState } from "react";
import { apiRequest } from "../services/api.js";


const EnrollmentForm = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourses, setSelectedCourses] = useState([]);

    const [errors, setErrors] = useState({});
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [confirmed, setConfirmed] = useState(false);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const data = await apiRequest("/courses");
                setCourses(data.courses);
            } catch (error) {
                setErrors({
                    courses: error.message
                });
            }
        };

        fetchCourses();
    }, []);

    const handleCourseChange = (courseId) => {
        setConfirmed(false);
        setResults([]);

        setSelectedCourses((previous) => {
            if (previous.includes(courseId)) {
                return previous.filter((id) => id !== courseId);
            }

            return [...previous, courseId];
        });

        setErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrors({});
        setResults([]);
        setConfirmed(false);

        if (selectedCourses.length === 0) {
            setErrors({
                courses: "Please select at least one course"
            });
            return;
        }

        setLoading(true);

        const enrollmentResults = [];
        const fieldErrors = {};

        try {
            for (const courseId of selectedCourses) {
                try {
                    const data = await apiRequest(
                        `/enrollments/${courseId}/enroll`,
                        {
                            method: "POST"
                        }
                    );

                    enrollmentResults.push({
                        courseId,
                        success: true,
                        message: data.message
                    });
                } catch (error) {
                    fieldErrors[courseId] = error.message;

                    enrollmentResults.push({
                        courseId,
                        success: false,
                        message: error.message
                    });
                }
            }

            setResults(enrollmentResults);

            if (enrollmentResults.some((item) => item.success)) {
                setConfirmed(true);
            }

            if (Object.keys(fieldErrors).length > 0) {
                setErrors(fieldErrors);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Course Enrollment</h2>

            <form onSubmit={handleSubmit}>
                <h3>Select Courses</h3>

                {courses.map((course) => (
                    <div key={course._id}>
                        <label>
                            <input
                                type="checkbox"
                                checked={selectedCourses.includes(course._id)}
                                onChange={() => handleCourseChange(course._id)}
                            />

                            {course.title}
                        </label>

                        {errors[course._id] && (
                            <p>{errors[course._id]}</p>
                        )}
                    </div>
                ))}

                {errors.courses && (
                    <p>{errors.courses}</p>
                )}

                <br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Enrolling..." : "Enroll Now"}
                </button>
            </form>

            {confirmed && (
                <div>
                    <h3>Enrollment Confirmation</h3>
                    <p>Your enrollment request was successful.</p>
                </div>
            )}

            {results.length > 0 && (
                <div>
                    <h3>Enrollment Results</h3>

                    {results.map((result) => {
                        const course = courses.find(
                            (item) => item._id === result.courseId
                        );

                        return (
                            <p key={result.courseId}>
                                {course?.title}: {result.message}
                            </p>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default EnrollmentForm;