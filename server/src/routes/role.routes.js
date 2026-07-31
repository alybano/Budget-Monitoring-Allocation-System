import express from "express";

import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../controllers/role.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

import { ROLES } from "../utils/constants.js";

const router = express.Router();

// Create Role
router.post(
    "/",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR
    ),
    create
);

// Get All Roles
router.get(
    "/",
    authMiddleware,
    getAll
);

// Get Role by ID
router.get(
    "/:id",
    authMiddleware,
    getById
);

// Update Role
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR
    ),
    update
);

// Delete Role
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR
    ),
    remove
);

export default router;