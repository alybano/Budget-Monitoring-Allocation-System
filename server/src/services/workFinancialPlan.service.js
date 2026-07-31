import prisma from "../config/prisma.js";

import { validateWorkFinancialPlan } from "../validators/workFinancialPlan.validator.js";

export const createWorkFinancialPlan = async (data) => {

    validateWorkFinancialPlan(data);

    const workFinancialPlan = await prisma.work_financial_plan.create({

        data: {
            fund_cluster: data.fund_cluster,
            fund_code_id: data.fund_code_id,
            description: data.description,
            source_code: data.source_code,
            beginning_balance: data.beginning_balance,
            utilization: data.utilization,
            unutilized_balance: data.unutilized_balance,
            year_1: data.year_1,
            year_2: data.year_2
        },

        include: {
            fund_codes: true,
            budget_breakdown: true
        }

    });

    return workFinancialPlan;

};

export const getAllWorkFinancialPlans = async () => {

    const workFinancialPlans = await prisma.work_financial_plan.findMany({

        include: {
            fund_codes: true,
            budget_breakdown: true
        },

        orderBy: {
            wfp_id: "asc"
        }

    });

    return workFinancialPlans;

};

export const getWorkFinancialPlanById = async (id) => {

    const workFinancialPlan = await prisma.work_financial_plan.findUnique({

        where: {
            wfp_id: Number(id)
        },

        include: {
            fund_codes: true,
            budget_breakdown: true
        }

    });

    if (!workFinancialPlan) {
        throw new Error("Work Financial Plan not found.");
    }

    return workFinancialPlan;

};

export const updateWorkFinancialPlan = async (id, data) => {

    validateWorkFinancialPlan(data);

    const existing = await prisma.work_financial_plan.findUnique({

        where: {
            wfp_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("Work Financial Plan not found.");
    }

    const updated = await prisma.work_financial_plan.update({

        where: {
            wfp_id: Number(id)
        },

        data: {
            fund_cluster: data.fund_cluster,
            fund_code_id: data.fund_code_id,
            description: data.description,
            source_code: data.source_code,
            beginning_balance: data.beginning_balance,
            utilization: data.utilization,
            unutilized_balance: data.unutilized_balance,
            year_1: data.year_1,
            year_2: data.year_2
        },

        include: {
            fund_codes: true,
            budget_breakdown: true
        }

    });

    return updated;

};

export const deleteWorkFinancialPlan = async (id) => {

    const existing = await prisma.work_financial_plan.findUnique({

        where: {
            wfp_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("Work Financial Plan not found.");
    }

    await prisma.work_financial_plan.delete({

        where: {
            wfp_id: Number(id)
        }

    });

    return true;

};