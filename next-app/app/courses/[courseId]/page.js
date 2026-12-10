import { getPublicCourse } from "@/lib/api";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CourseDetails({ params }) {
    const { courseId } = await params;

    const data = await getPublicCourse(courseId);

    if (!data) {
        notFound();
    }

    const course = data.course;

    return (
        <div>
            <h1>{course.title}</h1>

            <p>{course.description}</p>

            <p>Course Capacity: {course.capacity}</p>

            <h2>Course Content</h2>

            {course.content.map((item, index) => (
                <div key={index}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                </div>
            ))}

            <Link href="/login">
                Login to Enroll
            </Link>
        </div>
    );
}