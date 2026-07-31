import {
    getAllRBUDEntries,
    getRBUDEntryById,
    createRBUDEntry,
    updateRBUDEntry,
    deleteRBUDEntry
} from "../services/rbud.service.js";

import {
    validateCreateRBUD,
    validateUpdateRBUD
} from "../validators/rbud.validator.js";

import ApiError from "../utils/ApiError.js";
import { successResponse } from "../utils/response.js";

export const getRBUDEntries = async (req, res, next) => {
    try {
        const entries = await getAllRBUDEntries();

        return successResponse(
            res,
            entries,
            "RBUD entries retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const getRBUDEntry = async (req, res, next) => {
    try {
        const entry = await getRBUDEntryById(req.params.id);

        return successResponse(
            res,
            entry,
            "RBUD entry retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const addRBUDEntry = async (req, res, next) => {
    try {
        const errors = validateCreateRBUD(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const data = {
            ...req.body,
            created_by: req.user.user_id
        };

        const entry = await createRBUDEntry(data);

        return successResponse(
            res,
            entry,
            "RBUD entry created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const editRBUDEntry = async (req, res, next) => {
    try {
        const errors = validateUpdateRBUD(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const entry = await updateRBUDEntry(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            entry,
            "RBUD entry updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const removeRBUDEntry = async (req, res, next) => {
    try {
        const entry = await deleteRBUDEntry(req.params.id);

        return successResponse(
            res,
            entry,
            "RBUD entry deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};