import express from "express";

import {
    getRBUDEntries,
    getRBUDEntry,
    addRBUDEntry,
    editRBUDEntry,
    removeRBUDEntry
} from "../controllers/rbud.controller.js";

import authMiddleware, {
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

// View all RBUD entries
router.get(
    "/",
    authMiddleware,
    getRBUDEntries
);

// View one RBUD entry
router.get(
    "/:id",
    authMiddleware,
    getRBUDEntry
);

// Create RBUD entry
router.post(
    "/",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    addRBUDEntry
);

// Update RBUD entry
router.put(
    "/:id",
    authMiddleware,
    authorize("Administrator", "Budget Officer"),
    editRBUDEntry
);

// Delete RBUD entry
router.delete(
    "/:id",
    authMiddleware,
    authorize("Administrator"),
    removeRBUDEntry
);

export default router;