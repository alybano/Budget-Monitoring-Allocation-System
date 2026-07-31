import express from "express";

import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../controllers/workFinancialPlan.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

import { ROLES } from "../utils/constants.js";

const router = express.Router();

// Create Work Financial Plan
router.post(
    "/",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR,
        ROLES.BUDGET_OFFICER
    ),
    create
);

// Get All Work Financial Plans
router.get(
    "/",
    authMiddleware,
    getAll
);

// Get Work Financial Plan by ID
router.get(
    "/:id",
    authMiddleware,
    getById
);

// Update Work Financial Plan
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR,
        ROLES.BUDGET_OFFICER
    ),
    update
);

// Delete Work Financial Plan
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(
        ROLES.ADMINISTRATOR
    ),
    remove
);

export default router;