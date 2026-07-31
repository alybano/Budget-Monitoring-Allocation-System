// src/routes/auth.routes.js

import express from "express";

import {
    register,
    login
} from "../controllers/auth.controller.js";

import {
    validateRegister,
    validateLogin
} from "../validators/auth.validator.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

// Register
router.post(
    "/register",
    validateRegister,
    register
);

// Login
router.post(
    "/login",
    validateLogin,
    login
);

export default router;