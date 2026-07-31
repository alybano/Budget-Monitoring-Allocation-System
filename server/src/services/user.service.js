// src/services/user.service.js

import bcrypt from "bcrypt";
import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

const SALT_ROUNDS = 10;

/*
|--------------------------------------------------------------------------
| Get All Users
|--------------------------------------------------------------------------
*/

export const getAllUsers = async () => {

    const result = await pool.query(`
        SELECT
            user_id,
            first_name,
            middle_name,
            last_name,
            username,
            email,
            role,
            status,
            created_at,
            updated_at
        FROM users
        ORDER BY user_id ASC
    `);

    return result.rows;
};

/*
|--------------------------------------------------------------------------
| Get User By ID
|--------------------------------------------------------------------------
*/

export const getUserById = async (userId) => {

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
            status,
            created_at,
            updated_at
        FROM users
        WHERE user_id = $1
        `,
        [userId]
    );

    if (result.rows.length === 0) {
        throw new ApiError(404, "User not found.");
    }

    return result.rows[0];
};

/*
|--------------------------------------------------------------------------
| Create User
|--------------------------------------------------------------------------
*/

export const createUser = async (userData) => {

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

    const usernameExists = await pool.query(
        "SELECT user_id FROM users WHERE username = $1",
        [username]
    );

    if (usernameExists.rows.length > 0) {
        throw new ApiError(409, "Username already exists.");
    }

    const emailExists = await pool.query(
        "SELECT user_id FROM users WHERE email = $1",
        [email]
    );

    if (emailExists.rows.length > 0) {
        throw new ApiError(409, "Email already exists.");
    }

    const hashedPassword = await bcrypt.hash(
        password,
        SALT_ROUNDS
    );

    const result = await pool.query(
        `
        INSERT INTO users
        (
            first_name,
            middle_name,
            last_name,
            username,
            email,
            password,
            role,
            status
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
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

/*
|--------------------------------------------------------------------------
| Update User
|--------------------------------------------------------------------------
*/

export const updateUser = async (userId, userData) => {

    const {
        first_name,
        middle_name,
        last_name,
        username,
        email,
        role,
        status
    } = userData;

    const user = await pool.query(
        "SELECT * FROM users WHERE user_id = $1",
        [userId]
    );

    if (user.rows.length === 0) {
        throw new ApiError(404, "User not found.");
    }

    const usernameExists = await pool.query(
        `
        SELECT user_id
        FROM users
        WHERE username = $1
        AND user_id <> $2
        `,
        [username, userId]
    );

    if (usernameExists.rows.length > 0) {
        throw new ApiError(409, "Username already exists.");
    }

    const emailExists = await pool.query(
        `
        SELECT user_id
        FROM users
        WHERE email = $1
        AND user_id <> $2
        `,
        [email, userId]
    );

    if (emailExists.rows.length > 0) {
        throw new ApiError(409, "Email already exists.");
    }

    const result = await pool.query(
        `
        UPDATE users
        SET
            first_name = $1,
            middle_name = $2,
            last_name = $3,
            username = $4,
            email = $5,
            role = $6,
            status = $7,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $8
        RETURNING
            user_id,
            first_name,
            middle_name,
            last_name,
            username,
            email,
            role,
            status,
            updated_at
        `,
        [
            first_name,
            middle_name,
            last_name,
            username,
            email,
            role,
            status,
            userId
        ]
    );

    return result.rows[0];
};

/*
|--------------------------------------------------------------------------
| Change User Status
|--------------------------------------------------------------------------
*/

export const changeUserStatus = async (
    userId,
    status
) => {

    const result = await pool.query(
        `
        UPDATE users
        SET
            status = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $2
        RETURNING
            user_id,
            status
        `,
        [
            status,
            userId
        ]
    );

    if (result.rows.length === 0) {
        throw new ApiError(404, "User not found.");
    }

    return result.rows[0];
};

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/

export const resetPassword = async (
    userId,
    password
) => {

    const hashedPassword = await bcrypt.hash(
        password,
        SALT_ROUNDS
    );

    const result = await pool.query(
        `
        UPDATE users
        SET
            password = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $2
        RETURNING user_id
        `,
        [
            hashedPassword,
            userId
        ]
    );

    if (result.rows.length === 0) {
        throw new ApiError(404, "User not found.");
    }

    return {
        message: "Password reset successfully."
    };
};

/*
|--------------------------------------------------------------------------
| Delete User
|--------------------------------------------------------------------------
*/

export const deleteUser = async (
    userId
) => {

    const result = await pool.query(
        `
        DELETE FROM users
        WHERE user_id = $1
        RETURNING user_id
        `,
        [userId]
    );

    if (result.rows.length === 0) {
        throw new ApiError(404, "User not found.");
    }

    return {
        message: "User deleted successfully."
    };
};