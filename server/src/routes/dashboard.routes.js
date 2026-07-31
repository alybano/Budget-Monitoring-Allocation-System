import express from "express";

import {
    getDashboard,
    monthlyTrend,
    fundSummary,
    recentRAOD,
    recentRBUD,
    budgetStatus
} from "../controllers/dashboard.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * Dashboard
 */
router.get(
    "/",
    authMiddleware,
    getDashboard
);

/**
 * Monthly Trend
 */
router.get(
    "/monthly-trend",
    authMiddleware,
    monthlyTrend
);

/**
 * Fund Summary
 */
router.get(
    "/fund-summary",
    authMiddleware,
    fundSummary
);

/**
 * Recent RAOD
 */
router.get(
    "/recent-raod",
    authMiddleware,
    recentRAOD
);

/**
 * Recent RBUD
 */
router.get(
    "/recent-rbud",
    authMiddleware,
    recentRBUD
);

/**
 * Budget Status
 */
router.get(
    "/budget-status",
    authMiddleware,
    budgetStatus
);

export default router;