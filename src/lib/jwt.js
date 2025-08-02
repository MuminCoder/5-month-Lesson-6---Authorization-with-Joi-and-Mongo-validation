import jwt from "jsonwebtoken";

const jwtSecret = process.env.JWT_SECRET || "development-secret-key";

export const jwtService = {
    createToken: (payload) => {
        return jwt.sign(payload, jwtSecret, { expiresIn: "1d" });
    },
    verifyToken: (token) => {
        try {
            return jwt.verify(token, jwtSecret);
        } catch (error) {
            return null;
        }
    }
};