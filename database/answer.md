CREATE DATABASE learning_platform;

USE learning_platform;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);


CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,
    course_id INT NOT NULL,

    FOREIGN KEY (student_id)
        REFERENCES students(id),

    FOREIGN KEY (course_id)
        REFERENCES courses(id),

    UNIQUE(student_id, course_id)
);

INSERT INTO students (name, email)
VALUES
('Ira', 'ira@example.com'),
('Dev', 'dev@example.com');

INSERT INTO courses (id, title, capacity)
VALUES
(10, 'React', 30),
(11, 'PostgreSQL', 20);

INSERT INTO enrollments (student_id, course_id)
VALUES
(1, 10),
(2, 10);

// Q1
SELECT
    c.id,c.title,c.capacity
FROM courses c
LEFT JOIN enrollments e
    ON c.id = e.course_id
WHERE e.course_id IS NULL;


// Q2 

SELECT
    c.id,
    c.title,
    COUNT(e.student_id) AS enrollment_count
FROM courses c
LEFT JOIN enrollments e
    ON c.id = e.course_id
GROUP BY c.id, c.title;