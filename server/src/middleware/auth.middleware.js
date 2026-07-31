import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new ApiError(401, "Access denied. No token provided."));
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const result = await pool.query(
            `
            SELECT
                user_id,
                first_name,
                middle_name,
                last_name,
                username,
                email,
                role,
                status
            FROM users
            WHERE user_id = $1
            `,
            [decoded.user_id]
        );

        if (result.rows.length === 0) {
            return next(new ApiError(401, "User not found."));
        }

        const user = result.rows[0];

        if (user.status !== "Active") {
            return next(new ApiError(403, "Account is inactive."));
        }

        req.user = user;

        next();

    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {
            return next(new ApiError(401, "Invalid or expired token."));
        }

        next(error);
    }
};
export const authorize = (...roles) => {
    return (req, res, next) => {

        if (!req.user) {
            return next(
                new ApiError(401, "Unauthorized.")
            );
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new ApiError(403, "Access denied.")
            );
        }

        next();
    };
};
export default authMiddleware;