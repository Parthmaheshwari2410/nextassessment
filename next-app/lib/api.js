const API_URL = "http://localhost:5000/api";

export const getPublicCourse = async (courseId) => {
    const response = await fetch(
        `${API_URL}/courses/${courseId}`,
        {
            cache: "no-store"
        }
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
};

export const getMyCourses = async (token) => {
    const response = await fetch(
        `${API_URL}/enrollments/my-courses`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            cache: "no-store"
        }
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
};