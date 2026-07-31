import express from "express";

import {
    getRAODEntries,
    getRAODEntry,
    addRAODEntry,
    editRAODEntry,
    removeRAODEntry
} from "../controllers/raod.controller.js";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

// View all RAOD entries
router.get(
    "/",
    authMiddleware,
    getRAODEntries
);

// View a specific RAOD entry
router.get(
    "/:id",
    authMiddleware,
    getRAODEntry
);

// Create RAOD entry
router.post(
    "/",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    addRAODEntry
);

// Update RAOD entry
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    editRAODEntry
);

// Delete RAOD entry
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeRAODEntry
);

export default router;