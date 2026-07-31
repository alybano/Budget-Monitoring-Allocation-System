import express from "express";

import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../controllers/uacsCode.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

import { ROLES } from "../utils/constants.js";

const router = express.Router();

// Create UACS Code
router.post(
    "/",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR,
        ROLES.BUDGET_OFFICER
    ),
    create
);

// Get All UACS Codes
router.get(
    "/",
    authMiddleware,
    getAll
);

// Get UACS Code by ID
router.get(
    "/:id",
    authMiddleware,
    getById
);

// Update UACS Code
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR,
        ROLES.BUDGET_OFFICER
    ),
    update
);

// Delete UACS Code
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR
    ),
    remove
);

export default router;