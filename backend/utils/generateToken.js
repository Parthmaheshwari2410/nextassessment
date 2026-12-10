import jwt from "jsonwebtoken";

const generateToken = (student) => {
    return jwt.sign(
        {
            id: student._id.toString(),
            role: student.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );
};

export default generateToken;