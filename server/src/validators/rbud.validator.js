export const validateCreateRBUD = (data) => {
    const errors = [];

    if (!data.allocation_id) {
        errors.push("Budget allocation is required.");
    }

    if (!data.transaction_date) {
        errors.push("Transaction date is required.");
    }

    if (!data.particulars || data.particulars.trim() === "") {
        errors.push("Particulars is required.");
    }

    if (
        data.utilization_amount == null ||
        isNaN(data.utilization_amount)
    ) {
        errors.push("Utilization amount must be a valid number.");
    }

    if (
        data.disbursement_amount == null ||
        isNaN(data.disbursement_amount)
    ) {
        errors.push("Disbursement amount must be a valid number.");
    }

    return errors;
};

export const validateUpdateRBUD = (data) => {
    const errors = [];

    if (
        data.utilization_amount != null &&
        isNaN(data.utilization_amount)
    ) {
        errors.push("Utilization amount must be a valid number.");
    }

    if (
        data.disbursement_amount != null &&
        isNaN(data.disbursement_amount)
    ) {
        errors.push("Disbursement amount must be a valid number.");
    }

    return errors;
};