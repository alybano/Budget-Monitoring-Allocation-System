import * as trackingService from "../services/tracking.service.js";

/*
|--------------------------------------------------------------------------
| Get All Tracking
|--------------------------------------------------------------------------
*/

export const getAllTracking = async (req, res, next) => {
    try {
        const tracking = await trackingService.getAllTracking();

        res.status(200).json({
            success: true,
            data: tracking
        });

    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Get Tracking By ID
|--------------------------------------------------------------------------
*/

export const getTrackingById = async (req, res, next) => {
    try {

        const { id } = req.params;

        const tracking = await trackingService.getTrackingById(id);

        res.status(200).json({
            success: true,
            data: tracking
        });

    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Create Tracking
|--------------------------------------------------------------------------
*/

export const createTracking = async (req, res, next) => {
    try {

        const tracking = await trackingService.createTracking(req.body);

        res.status(201).json({
            success: true,
            message: "Tracking record created successfully.",
            data: tracking
        });

    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Update Tracking
|--------------------------------------------------------------------------
*/

export const updateTracking = async (req, res, next) => {
    try {

        const { id } = req.params;

        const tracking = await trackingService.updateTracking(
            id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Tracking record updated successfully.",
            data: tracking
        });

    } catch (error) {
        next(error);
    }
};

/*
|--------------------------------------------------------------------------
| Delete Tracking
|--------------------------------------------------------------------------
*/

export const deleteTracking = async (req, res, next) => {
    try {

        const { id } = req.params;

        await trackingService.deleteTracking(id);

        res.status(200).json({
            success: true,
            message: "Tracking record deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};