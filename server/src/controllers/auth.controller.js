import { registerUser, loginUser } from "../services/auth.service.js";
import { successResponse } from "../utils/response.js";

export const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        return successResponse(
            res,
            user,
            "User registered successfully.",
            201
        );
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const result = await loginUser(req.body);

        return successResponse(
            res,
            result,
            "Login successful.",
            200
        );
    } catch (error) {
        next(error);
    }
};