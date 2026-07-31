import {
    getAllFundSources,
    getFundSourceById,
    createFundSource,
    updateFundSource,
    deleteFundSource
} from "../services/fundSource.service.js";

import {
    validateCreateFundSource,
    validateUpdateFundSource
} from "../validators/fundSource.validator.js";

import ApiError from "../utils/ApiError.js";
import { successResponse } from "../utils/response.js";

export const getFundSources = async (req, res, next) => {
    try {
        const fundSources = await getAllFundSources();

        return successResponse(
            res,
            fundSources,
            "Fund sources retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const getFundSource = async (req, res, next) => {
    try {
        const fundSource = await getFundSourceById(req.params.id);

        return successResponse(
            res,
            fundSource,
            "Fund source retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const addFundSource = async (req, res, next) => {
    try {
        const errors = validateCreateFundSource(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const fundSource = await createFundSource(req.body);

        return successResponse(
            res,
            fundSource,
            "Fund source created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const editFundSource = async (req, res, next) => {
    try {
        const errors = validateUpdateFundSource(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const fundSource = await updateFundSource(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            fundSource,
            "Fund source updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const removeFundSource = async (req, res, next) => {
    try {
        const fundSource = await deleteFundSource(req.params.id);

        return successResponse(
            res,
            fundSource,
            "Fund source deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};