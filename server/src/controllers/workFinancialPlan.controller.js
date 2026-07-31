import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/response.js";

import {
    createWorkFinancialPlan,
    getAllWorkFinancialPlans,
    getWorkFinancialPlanById,
    updateWorkFinancialPlan,
    deleteWorkFinancialPlan
} from "../services/workFinancialPlan.service.js";

export const create = asyncHandler(async (req, res) => {

    const result = await createWorkFinancialPlan(req.body);

    successResponse(
        res,
        "Work Financial Plan created successfully.",
        result,
        201
    );

});

export const getAll = asyncHandler(async (req, res) => {

    const result = await getAllWorkFinancialPlans();

    successResponse(
        res,
        "Work Financial Plans retrieved successfully.",
        result
    );

});

export const getById = asyncHandler(async (req, res) => {

    const result = await getWorkFinancialPlanById(
        req.params.id
    );

    successResponse(
        res,
        "Work Financial Plan retrieved successfully.",
        result
    );

});

export const update = asyncHandler(async (req, res) => {

    const result = await updateWorkFinancialPlan(
        req.params.id,
        req.body
    );

    successResponse(
        res,
        "Work Financial Plan updated successfully.",
        result
    );

});

export const remove = asyncHandler(async (req, res) => {

    await deleteWorkFinancialPlan(
        req.params.id
    );

    successResponse(
        res,
        "Work Financial Plan deleted successfully."
    );

});