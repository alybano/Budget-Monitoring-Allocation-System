import prisma from "../config/prisma.js";

import { validateUACSCode } from "../validators/uacsCode.validator.js";

export const createUACSCode = async (data) => {

    validateUACSCode(data);

    const uacsCode = await prisma.uacs_codes.create({

        data: {
            uacs_code: data.uacs_code,
            old_uacs_code: data.old_uacs_code,
            accounts_title: data.accounts_title
        }

    });

    return uacsCode;

};

export const getAllUACSCodes = async () => {

    const uacsCodes = await prisma.uacs_codes.findMany({

        include: {
            budget_breakdown: true
        },

        orderBy: {
            uacs_id: "asc"
        }

    });

    return uacsCodes;

};

export const getUACSCodeById = async (id) => {

    const uacsCode = await prisma.uacs_codes.findUnique({

        where: {
            uacs_id: Number(id)
        },

        include: {
            budget_breakdown: true
        }

    });

    if (!uacsCode) {
        throw new Error("UACS Code not found.");
    }

    return uacsCode;

};

export const updateUACSCode = async (id, data) => {

    validateUACSCode(data);

    const existing = await prisma.uacs_codes.findUnique({

        where: {
            uacs_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("UACS Code not found.");
    }

    const duplicate = await prisma.uacs_codes.findFirst({

        where: {
            uacs_code: data.uacs_code,
            NOT: {
                uacs_id: Number(id)
            }
        }

    });

    if (duplicate) {
        throw new Error("UACS Code already exists.");
    }

    const updated = await prisma.uacs_codes.update({

        where: {
            uacs_id: Number(id)
        },

        data: {
            uacs_code: data.uacs_code,
            old_uacs_code: data.old_uacs_code,
            accounts_title: data.accounts_title
        }

    });

    return updated;

};

export const deleteUACSCode = async (id) => {

    const existing = await prisma.uacs_codes.findUnique({

        where: {
            uacs_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("UACS Code not found.");
    }

    await prisma.uacs_codes.delete({

        where: {
            uacs_id: Number(id)
        }

    });

    return true;

};