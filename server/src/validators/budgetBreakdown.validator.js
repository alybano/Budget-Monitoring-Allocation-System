export const validateCreateBudgetBreakdown = (data) => {
    const errors = [];

    if (!data.fund_id) {
        errors.push("Fund source is required.");
    }

    if (!data.fiscal_year) {
        errors.push("Fiscal year is required.");
    }

    if (!data.office_name || data.office_name.trim() === "") {
        errors.push("Office name is required.");
    }

    if (!data.account_name || data.account_name.trim() === "") {
        errors.push("Account name is required.");
    }

    if (data.appropriation == null || isNaN(data.appropriation)) {
        errors.push("Appropriation must be a valid number.");
    }

    if (data.allotment == null || isNaN(data.allotment)) {
        errors.push("Allotment must be a valid number.");
    }

    if (data.obligated == null || isNaN(data.obligated)) {
        errors.push("Obligated amount must be a valid number.");
    }

    if (data.disbursed == null || isNaN(data.disbursed)) {
        errors.push("Disbursed amount must be a valid number.");
    }

    return errors;
};

export const validateUpdateBudgetBreakdown = (data) => {
    const errors = [];

    if (data.fiscal_year && isNaN(data.fiscal_year)) {
        errors.push("Fiscal year must be valid.");
    }

    if (data.appropriation != null && isNaN(data.appropriation)) {
        errors.push("Appropriation must be a valid number.");
    }

    if (data.allotment != null && isNaN(data.allotment)) {
        errors.push("Allotment must be a valid number.");
    }

    if (data.obligated != null && isNaN(data.obligated)) {
        errors.push("Obligated amount must be a valid number.");
    }

    if (data.disbursed != null && isNaN(data.disbursed)) {
        errors.push("Disbursed amount must be a valid number.");
    }

    return errors;
};