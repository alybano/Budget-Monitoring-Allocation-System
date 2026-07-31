import express from "express";

import {
    getBudgetBreakdowns,
    getBudgetBreakdown,
    addBudgetBreakdown,
    editBudgetBreakdown,
    removeBudgetBreakdown
} from "../controllers/budgetBreakdown.controller.js";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

// View Budget Breakdowns
router.get(
    "/",
    authMiddleware,
    getBudgetBreakdowns
);

// View Single Budget Breakdown
router.get(
    "/:id",
    authMiddleware,
    getBudgetBreakdown
);

// Create Budget Breakdown
router.post(
    "/",
    authMiddleware,
    authorize("Administrator"),
    addBudgetBreakdown
);

// Update Budget Breakdown
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    editBudgetBreakdown
);

// Delete Budget Breakdown
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeBudgetBreakdown
);

export default router;