import {
    getAllBudgetBreakdowns,
    getBudgetBreakdownById,
    createBudgetBreakdown,
    updateBudgetBreakdown,
    deleteBudgetBreakdown
} from "../services/budgetBreakdown.service.js";

import {
    validateCreateBudgetBreakdown,
    validateUpdateBudgetBreakdown
} from "../validators/budgetBreakdown.validator.js";

import ApiError from "../utils/ApiError.js";
import { successResponse } from "../utils/response.js";

export const getBudgetBreakdowns = async (req, res, next) => {
    try {
        const budgets = await getAllBudgetBreakdowns();

        return successResponse(
            res,
            budgets,
            "Budget breakdowns retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const getBudgetBreakdown = async (req, res, next) => {
    try {
        const budget = await getBudgetBreakdownById(req.params.id);

        return successResponse(
            res,
            budget,
            "Budget breakdown retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const addBudgetBreakdown = async (req, res, next) => {
    try {
        const errors = validateCreateBudgetBreakdown(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const budget = await createBudgetBreakdown({
            ...req.body,
            created_by: req.user.user_id
        });

        return successResponse(
            res,
            budget,
            "Budget breakdown created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const editBudgetBreakdown = async (req, res, next) => {
    try {
        const errors = validateUpdateBudgetBreakdown(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const budget = await updateBudgetBreakdown(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            budget,
            "Budget breakdown updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const removeBudgetBreakdown = async (req, res, next) => {
    try {
        await deleteBudgetBreakdown(req.params.id);

        return successResponse(
            res,
            null,
            "Budget breakdown deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};