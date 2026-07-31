import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

const SALT_ROUNDS = 10;

export const registerUser = async (userData) => {
    const {
        first_name,
        middle_name,
        last_name,
        username,
        email,
        password,
        role,
        status = "Active"
    } = userData;

    // Check if username already exists
    const usernameExists = await pool.query(
        "SELECT user_id FROM users WHERE username = $1",
        [username]
    );

    if (usernameExists.rows.length > 0) {
        throw new ApiError(409, "Username already exists.");
    }

    // Check if email already exists
    const emailExists = await pool.query(
        "SELECT user_id FROM users WHERE email = $1",
        [email]
    );

    if (emailExists.rows.length > 0) {
        throw new ApiError(409, "Email already exists.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Insert user
    const result = await pool.query(
        `
        INSERT INTO users (
            first_name,
            middle_name,
            last_name,
            username,
            email,
            password,
            role,
            status
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING
            user_id,
            first_name,
            middle_name,
            last_name,
            username,
            email,
            role,
            status,
            created_at
        `,
        [
            first_name,
            middle_name,
            last_name,
            username,
            email,
            hashedPassword,
            role,
            status
        ]
    );

    return result.rows[0];
};

export const loginUser = async ({ username, password }) => {

    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE username = $1
        `,
        [username]
    );

    if (result.rows.length === 0) {
        throw new ApiError(401, "Invalid username or password.");
    }

    const user = result.rows[0];

    // Check account status
    if (user.status !== "Active") {
        throw new ApiError(403, "Your account is inactive.");
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new ApiError(401, "Invalid username or password.");
    }

    // Generate JWT
    const token = jwt.sign(
        {
            user_id: user.user_id,
            username: user.username,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );

    return {
        token,
        user: {
            user_id: user.user_id,
            first_name: user.first_name,
            middle_name: user.middle_name,
            last_name: user.last_name,
            username: user.username,
            email: user.email,
            role: user.role,
            status: user.status
        }
    };
};