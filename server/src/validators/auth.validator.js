import ApiError from "../utils/ApiError.js";

export const validateRegister = (req, res, next) => {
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

    // Required fields
    if (
        !first_name ||
        !last_name ||
        !username ||
        !email ||
        !password ||
        !confirmPassword ||
        !role
    ) {
        return next(new ApiError(400, "Please fill in all required fields."));
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return next(new ApiError(400, "Invalid email address."));
    }

    // Username length
    if (username.length < 4) {
        return next(
            new ApiError(400, "Username must be at least 4 characters.")
        );
    }

    // Password length
    if (password.length < 8) {
        return next(
            new ApiError(400, "Password must be at least 8 characters.")
        );
    }

    // Password confirmation
    if (password !== confirmPassword) {
        return next(
            new ApiError(400, "Passwords do not match.")
        );
    }

    // Allowed Roles
    const allowedRoles = [
        "Administrator",
        "Budget Officer",
        "Accounting Officer"
    ];

    if (!allowedRoles.includes(role)) {
        return next(
            new ApiError(400, "Invalid user role.")
        );
    }

    // Allowed Status
    const allowedStatus = [
        "Active",
        "Inactive"
    ];

    if (status && !allowedStatus.includes(status)) {
        return next(
            new ApiError(400, "Invalid account status.")
        );
    }

    next();
};

export const validateLogin = (req, res, next) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return next(
            new ApiError(400, "Username and password are required.")
        );
    }

    next();
};