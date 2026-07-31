import express from "express";

import {
    getFundSources,
    getFundSource,
    addFundSource,
    editFundSource,
    removeFundSource
} from "../controllers/fundSource.controller.js";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

// Get all fund sources
router.get(
    "/",
    authMiddleware,
    getFundSources
);

// Get one fund source
router.get(
    "/:id",
    authMiddleware,
    getFundSource
);

// Create fund source
router.post(
    "/",
    authMiddleware,
    authorize("Administrator"),
    addFundSource
);

// Update fund source
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    editFundSource
);

// Delete fund source
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeFundSource
);

export default router;