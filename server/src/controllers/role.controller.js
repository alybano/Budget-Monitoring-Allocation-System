import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/response.js";

import {
    createRole,
    getAllRoles,
    getRoleById,
    updateRole,
    deleteRole
} from "../services/role.service.js";

export const create = asyncHandler(async (req, res) => {

    const result = await createRole(req.body);

    successResponse(
        res,
        "Role created successfully.",
        result,
        201
    );

});

export const getAll = asyncHandler(async (req, res) => {

    const result = await getAllRoles();

    successResponse(
        res,
        "Roles retrieved successfully.",
        result
    );

});

export const getById = asyncHandler(async (req, res) => {

    const result = await getRoleById(
        req.params.id
    );

    successResponse(
        res,
        "Role retrieved successfully.",
        result
    );

});

export const update = asyncHandler(async (req, res) => {

    const result = await updateRole(
        req.params.id,
        req.body
    );

    successResponse(
        res,
        "Role updated successfully.",
        result
    );

});

export const remove = asyncHandler(async (req, res) => {

    await deleteRole(
        req.params.id
    );

    successResponse(
        res,
        "Role deleted successfully."
    );

});