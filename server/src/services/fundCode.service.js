import prisma from "../config/prisma.js";
import ApiError from "../utils/apiError.js";
import { validateFundCode } from "../validators/fundCode.validator.js";

export const createFundCode = async (data) => {

    validateFundCode(data);

    const fundCode = await prisma.fund_codes.create({

        data: {
            fund_code: data.fund_code,
            campus: data.campus
        }

    });

    return fundCode;

};

export const getAllFundCodes = async () => {

    const fundCodes = await prisma.fund_codes.findMany({

        include: {
            work_financial_plan: true
        },

        orderBy: {
            fund_code_id: "asc"
        }

    });

    return fundCodes;

};

export const getFundCodeById = async (id) => {

    const fundCode = await prisma.fund_codes.findUnique({

        where: {
            fund_code_id: Number(id)
        },

        include: {
            work_financial_plan: true
        }

    });

    if (!fundCode) {
        throw new Error("Fund Code not found.");
    }

    return fundCode;

};

export const updateFundCode = async (id, data) => {

    validateFundCode(data);

    const existing = await prisma.fund_codes.findUnique({

        where: {
            fund_code_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("Fund Code not found.");
    }

    const updated = await prisma.fund_codes.update({

        where: {
            fund_code_id: Number(id)
        },

        data: {
            fund_code: data.fund_code,
            campus: data.campus
        }

    });

    return updated;

};

export const deleteFundCode = async (id) => {

    const existing = await prisma.fund_codes.findUnique({

        where: {
            fund_code_id: Number(id)
        }

    });

    if (!existing) {
    throw new ApiError(404, "Fund Code not found.");
}

    await prisma.fund_codes.delete({

        where: {
            fund_code_id: Number(id)
        }

    });

    return true;

};