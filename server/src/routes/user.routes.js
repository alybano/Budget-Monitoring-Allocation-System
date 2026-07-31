import express from "express";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

import {
    validateCreateUser,
    validateUpdateUser,
    validateStatus,
    validateResetPassword
} from "../validators/user.validator.js";

import {
    getUsers,
    getUser,
    addUser,
    editUser,
    updateUserStatus,
    resetUserPassword,
    removeUser
} from "../controllers/user.controller.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| User Routes
|--------------------------------------------------------------------------
*/

// Get All Users
router.get(
    "/",
    authMiddleware,
    authorize("Administrator"),
    getUsers
);

// Get Single User
router.get(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    getUser
);

// Create User
router.post(
    "/",
    authMiddleware,
    authorize("Administrator"),
    validateCreateUser,
    addUser
);

// Update User
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    validateUpdateUser,
    editUser
);

// Change Status
router.patch(
    "/:id/status",
    authMiddleware,
    authorize("Administrator"),
    validateStatus,
    updateUserStatus
);

// Reset Password
router.patch(
    "/:id/reset-password",
    authMiddleware,
    authorize("Administrator"),
    validateResetPassword,
    resetUserPassword
);

// Delete User
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeUser
);

export default router;