import {
    getAllRAODEntries,
    getRAODEntryById,
    createRAODEntry,
    updateRAODEntry,
    deleteRAODEntry
} from "../services/raod.service.js";

import {
    validateCreateRAOD,
    validateUpdateRAOD
} from "../validators/raod.validator.js";

import ApiError from "../utils/ApiError.js";
import { successResponse } from "../utils/response.js";

export const getRAODEntries = async (req, res, next) => {
    try {
        const entries = await getAllRAODEntries();

        return successResponse(
            res,
            entries,
            "RAOD entries retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const getRAODEntry = async (req, res, next) => {
    try {
        const entry = await getRAODEntryById(req.params.id);

        return successResponse(
            res,
            entry,
            "RAOD entry retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const addRAODEntry = async (req, res, next) => {
    try {
        const errors = validateCreateRAOD(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const data = {
            ...req.body,
            created_by: req.user.user_id
        };

        const entry = await createRAODEntry(data);

        return successResponse(
            res,
            entry,
            "RAOD entry created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const editRAODEntry = async (req, res, next) => {
    try {
        const errors = validateUpdateRAOD(req.body);

        if (errors.length > 0) {
            throw new ApiError(400, errors.join(" "));
        }

        const entry = await updateRAODEntry(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            entry,
            "RAOD entry updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

export const removeRAODEntry = async (req, res, next) => {
    try {
        const entry = await deleteRAODEntry(req.params.id);

        return successResponse(
            res,
            entry,
            "RAOD entry deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};