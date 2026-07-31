import {
    getAllBudgetAllocations,
    getBudgetAllocationById,
    createBudgetAllocation,
    updateBudgetAllocation,
    deleteBudgetAllocation
} from "../services/budgetAllocation.service.js";

import {
    validateCreateBudgetAllocation,
    validateUpdateBudgetAllocation
} from "../validators/budgetAllocation.validator.js";

import ApiError from "../utils/ApiError.js";
import { successResponse } from "../utils/response.js";

export const getBudgetAllocations = async (req, res, next) => {
    try {
        const allocations = await getAllBudgetAllocations();

        return successResponse(
            res,
            allocations,
            "Budget allocations retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const getBudgetAllocation = async (req, res, next) => {
    try {
        const allocation = await getBudgetAllocationById(req.params.id);

        return successResponse(
            res,
            allocation,
            "Budget allocation retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const addBudgetAllocation = async (req, res, next) => {
    try {
        const errors = validateCreateBudgetAllocation(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const data = {
            ...req.body,
            created_by: req.user.user_id
        };

        const allocation = await createBudgetAllocation(data);

        return successResponse(
            res,
            allocation,
            "Budget allocation created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const editBudgetAllocation = async (req, res, next) => {
    try {
        const errors = validateUpdateBudgetAllocation(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const allocation = await updateBudgetAllocation(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            allocation,
            "Budget allocation updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const removeBudgetAllocation = async (req, res, next) => {
    try {
        const allocation = await deleteBudgetAllocation(req.params.id);

        return successResponse(
            res,
            allocation,
            "Budget allocation deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};