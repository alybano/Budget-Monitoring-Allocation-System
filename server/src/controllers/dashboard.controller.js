import {
    getDashboardData,
    getMonthlyTrend,
    getFundSummary,
    getRecentRAOD,
    getRecentRBUD,
    getBudgetStatus
} from "../services/dashboard.service.js";

import { successResponse } from "../utils/response.js";

/**
 * Dashboard Summary
 */
export const getDashboard = async (req, res, next) => {
    try {

        const dashboard = await getDashboardData();

        return successResponse(
            res,
            dashboard,
            "Dashboard retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};

/**
 * Monthly Trend
 */
export const monthlyTrend = async (req, res, next) => {
    try {

        const data = await getMonthlyTrend();

        return successResponse(
            res,
            data,
            "Monthly trend retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};

/**
 * Fund Summary
 */
export const fundSummary = async (req, res, next) => {
    try {

        const data = await getFundSummary();

        return successResponse(
            res,
            data,
            "Fund summary retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};

/**
 * Recent RAOD
 */
export const recentRAOD = async (req, res, next) => {
    try {

        const data = await getRecentRAOD();

        return successResponse(
            res,
            data,
            "Recent RAOD retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};

/**
 * Recent RBUD
 */
export const recentRBUD = async (req, res, next) => {
    try {

        const data = await getRecentRBUD();

        return successResponse(
            res,
            data,
            "Recent RBUD retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};

/**
 * Budget Status
 */
export const budgetStatus = async (req, res, next) => {
    try {

        const data = await getBudgetStatus();

        return successResponse(
            res,
            data,
            "Budget status retrieved successfully."
        );

    } catch (error) {
        next(error);
    }
};