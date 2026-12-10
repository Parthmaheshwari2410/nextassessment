
// javascript Questions A 
const buildStudentResults = (students, marks) => {
    const subjects = [...new Set(
        marks.map((item) => item.subject)
    )];

    return students.map((student) => {
        const studentMarks = marks.filter(
            (item) => item.studentId === student.id
        );

        const markMap = new Map(
            studentMarks.map((item) => [
                item.subject,
                item.mark
            ])
        );

        const hasMissingMarks = subjects.some(
            (subject) => !markMap.has(subject)
        );

        if (hasMissingMarks || subjects.length === 0) {
            return {
                id: student.id,
                name: student.name,
                total: null,
                percentage: null,
                status: "Incomplete"
            };
        }

        const total = studentMarks.reduce(
            (sum, item) => sum + item.mark,
            0
        );

        const percentage = total / subjects.length;

        const passed = studentMarks.every(
            (item) => item.mark >= 35
        );

        return {
            id: student.id,
            name: student.name,
            total,
            percentage: Number(percentage.toFixed(2)),
            status: passed ? "Pass" : "Fail"
        };
    });
};

export default buildStudentResults;