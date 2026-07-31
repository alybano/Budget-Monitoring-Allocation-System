// src/validators/user.validator.js

import ApiError from "../utils/ApiError.js";

const allowedRoles = [
    "Administrator",
    "Budget Officer",
    "Accounting Officer"
];

const allowedStatus = [
    "Active",
    "Inactive"
];

export const validateCreateUser = (req, res, next) => {

    const {
        first_name,
        middle_name,
        last_name,
        username,
        email,
        password,
        confirmPassword,
        role,
        status
    } = req.body;

    if (
        !first_name ||
        !last_name ||
        !username ||
        !email ||
        !password ||
        !confirmPassword ||
        !role
    ) {
        return next(
            new ApiError(400, "Please fill in all required fields.")
        );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return next(
            new ApiError(400, "Invalid email address.")
        );
    }

    if (username.length < 4) {
        return next(
            new ApiError(400, "Username must be at least 4 characters.")
        );
    }

    if (password.length < 8) {
        return next(
            new ApiError(400, "Password must be at least 8 characters.")
        );
    }

    if (password !== confirmPassword) {
        return next(
            new ApiError(400, "Passwords do not match.")
        );
    }

    if (!allowedRoles.includes(role)) {
        return next(
            new ApiError(400, "Invalid role.")
        );
    }

    if (status && !allowedStatus.includes(status)) {
        return next(
            new ApiError(400, "Invalid status.")
        );
    }

    next();
};

export const validateUpdateUser = (req, res, next) => {

    const {
        first_name,
        middle_name,
        last_name,
        username,
        email,
        role,
        status
    } = req.body;

    if (
        !first_name ||
        !last_name ||
        !username ||
        !email ||
        !role
    ) {
        return next(
            new ApiError(400, "Please fill in all required fields.")
        );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return next(
            new ApiError(400, "Invalid email address.")
        );
    }

    if (!allowedRoles.includes(role)) {
        return next(
            new ApiError(400, "Invalid role.")
        );
    }

    if (status && !allowedStatus.includes(status)) {
        return next(
            new ApiError(400, "Invalid status.")
        );
    }

    next();
};

export const validateStatus = (req, res, next) => {

    const { status } = req.body;

    if (!allowedStatus.includes(status)) {
        return next(
            new ApiError(400, "Invalid status.")
        );
    }

    next();
};

export const validateResetPassword = (req, res, next) => {

    const {
        password,
        confirmPassword
    } = req.body;

    if (!password || !confirmPassword) {
        return next(
            new ApiError(400, "Password is required.")
        );
    }

    if (password.length < 8) {
        return next(
            new ApiError(
                400,
                "Password must be at least 8 characters."
            )
        );
    }

    if (password !== confirmPassword) {
        return next(
            new ApiError(400, "Passwords do not match.")
        );
    }

    next();
};