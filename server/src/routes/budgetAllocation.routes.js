import express from "express";

import {
    getBudgetAllocations,
    getBudgetAllocation,
    addBudgetAllocation,
    editBudgetAllocation,
    removeBudgetAllocation
} from "../controllers/budgetAllocation.controller.js";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

// Get all budget allocations
router.get(
    "/",
    authMiddleware,
    getBudgetAllocations
);

// Get budget allocation by ID
router.get(
    "/:id",
    authMiddleware,
    getBudgetAllocation
);

// Create budget allocation
router.post(
    "/",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    addBudgetAllocation
);

// Update budget allocation
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    editBudgetAllocation
);

// Delete budget allocation
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeBudgetAllocation
);

export default router;