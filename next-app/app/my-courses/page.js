import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getMyCourses } from "@/lib/api";

export default async function MyCoursesPage() {
    const cookieStore = await cookies();

    const token = cookieStore.get("session")?.value;

    if (!token) {
        redirect("/login");
    }

    const data = await getMyCourses(token);

    if (!data) {
        return (
            <div>
                <h1>Unable to load courses</h1>
                <p>Please login again.</p>
            </div>
        );
    }

    return (
        <div>
            <h1>My Courses</h1>

            {data.enrollments.length === 0 && (
                <p>You have not enrolled in any course.</p>
            )}

            {data.enrollments.map((enrollment) => (
                <div key={enrollment.course._id}>
                    <h2>{enrollment.course.title}</h2>

                    <p>{enrollment.course.description}</p>

                    <p>Status: {enrollment.status}</p>
                </div>
            ))}
        </div>
    );
}