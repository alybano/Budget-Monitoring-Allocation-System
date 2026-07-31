import express from "express";

import {
    getAllTracking,
    getTrackingById,
    createTracking,
    updateTracking,
    deleteTracking
} from "../controllers/tracking.controller.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Tracking Routes
|--------------------------------------------------------------------------
*/

// GET all tracking records
router.get("/", getAllTracking);

// GET tracking by ID
router.get("/:id", getTrackingById);

// CREATE tracking record
router.post("/", createTracking);

// UPDATE tracking record
router.put("/:id", updateTracking);

// DELETE tracking record
router.delete("/:id", deleteTracking);

export default router;