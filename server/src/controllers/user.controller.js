// src/controllers/user.controller.js

import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    changeUserStatus,
    resetPassword,
    deleteUser
} from "../services/user.service.js";

import { successResponse } from "../utils/response.js";

/*
|--------------------------------------------------------------------------
| Get All Users
|--------------------------------------------------------------------------
*/

export const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        return successResponse(
            res,
            users,
            "Users retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Get User By ID
|--------------------------------------------------------------------------
*/

export const getUser = async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);

        return successResponse(
            res,
            user,
            "User retrieved successfully."
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Create User
|--------------------------------------------------------------------------
*/

export const addUser = async (req, res, next) => {
    try {
        const user = await createUser(req.body);

        return successResponse(
            res,
            user,
            "User created successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Update User
|--------------------------------------------------------------------------
*/

export const editUser = async (req, res, next) => {
    try {
        const user = await updateUser(
            req.params.id,
            req.body
        );

        return successResponse(
            res,
            user,
            "User updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Change User Status
|--------------------------------------------------------------------------
*/

export const updateUserStatus = async (req, res, next) => {
    try {
        const user = await changeUserStatus(
            req.params.id,
            req.body.status
        );

        return successResponse(
            res,
            user,
            "User status updated successfully."
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/

export const resetUserPassword = async (req, res, next) => {
    try {
        const result = await resetPassword(
            req.params.id,
            req.body.password
        );

        return successResponse(
            res,
            result,
            "Password reset successfully."
        );
    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Delete User
|--------------------------------------------------------------------------
*/

export const removeUser = async (req, res, next) => {
    try {
        const result = await deleteUser(
            req.params.id
        );

        return successResponse(
            res,
            result,
            "User deleted successfully."
        );
    } catch (error) {
        next(error);
    }
};