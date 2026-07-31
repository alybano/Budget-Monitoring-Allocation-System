import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/response.js";

import {
    createFundCode,
    getAllFundCodes,
    getFundCodeById,
    updateFundCode,
    deleteFundCode
} from "../services/fundCode.service.js";

export const create = asyncHandler(async (req, res) => {

    const result = await createFundCode(req.body);

    successResponse(
        res,
        "Fund code created successfully.",
        result,
        201
    );

});

export const getAll = asyncHandler(async (req, res) => {

    const result = await getAllFundCodes();

    successResponse(
        res,
        "Fund codes retrieved successfully.",
        result
    );

});

export const getById = asyncHandler(async (req, res) => {

    const result = await getFundCodeById(
        req.params.id
    );

    successResponse(
        res,
        "Fund code retrieved successfully.",
        result
    );

});

export const update = asyncHandler(async (req, res) => {

    const result = await updateFundCode(
        req.params.id,
        req.body
    );

    successResponse(
        res,
        "Fund code updated successfully.",
        result
    );

});

export const remove = asyncHandler(async (req, res) => {

    await deleteFundCode(
        req.params.id
    );

    successResponse(
        res,
        "Fund code deleted successfully."
    );

});