import express from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import budgetAllocationRoutes from "./budgetAllocation.routes.js";
import raodRoutes from "./raod.routes.js";
import rbudRoutes from "./rbud.routes.js";
import fundSourceRoutes from "./fundSource.routes.js";
import dashboardRoutes from "./dashboard.routes.js";
import trackingRoutes from "./tracking.routes.js";


const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/budget-allocations", budgetAllocationRoutes);
router.use("/raod", raodRoutes);
router.use("/rbud", rbudRoutes);
router.use("/fund-sources", fundSourceRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/tracking", trackingRoutes);

export default router;