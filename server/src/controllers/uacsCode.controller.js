import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/response.js";

import {
    createUACSCode,
    getAllUACSCodes,
    getUACSCodeById,
    updateUACSCode,
    deleteUACSCode
} from "../services/uacsCode.service.js";

export const create = asyncHandler(async (req, res) => {

    const result = await createUACSCode(req.body);

    successResponse(
        res,
        "UACS code created successfully.",
        result,
        201
    );

});

export const getAll = asyncHandler(async (req, res) => {

    const result = await getAllUACSCodes();

    successResponse(
        res,
        "UACS codes retrieved successfully.",
        result
    );

});

export const getById = asyncHandler(async (req, res) => {

    const result = await getUACSCodeById(
        req.params.id
    );

    successResponse(
        res,
        "UACS code retrieved successfully.",
        result
    );

});

export const update = asyncHandler(async (req, res) => {

    const result = await updateUACSCode(
        req.params.id,
        req.body
    );

    successResponse(
        res,
        "UACS code updated successfully.",
        result
    );

});

export const remove = asyncHandler(async (req, res) => {

    await deleteUACSCode(
        req.params.id
    );

    successResponse(
        res,
        "UACS code deleted successfully."
    );

});