export const validateCreateBudgetAllocation = (data) => {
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

    if (
        data.appropriation == null ||
        isNaN(data.appropriation)
    ) {
        errors.push("Appropriation must be a valid number.");
    }

    if (
        data.allotment == null ||
        isNaN(data.allotment)
    ) {
        errors.push("Allotment must be a valid number.");
    }

    return errors;
};

export const validateUpdateBudgetAllocation = (data) => {
    const errors = [];

    if (
        data.appropriation != null &&
        isNaN(data.appropriation)
    ) {
        errors.push("Appropriation must be a valid number.");
    }

    if (
        data.allotment != null &&
        isNaN(data.allotment)
    ) {
        errors.push("Allotment must be a valid number.");
    }

    return errors;
};
