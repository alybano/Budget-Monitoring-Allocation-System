export const validateCreateRAOD = (data) => {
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
        data.obligation_amount == null ||
        isNaN(data.obligation_amount)
    ) {
        errors.push("Obligation amount must be a valid number.");
    }

    if (
        data.disbursement_amount == null ||
        isNaN(data.disbursement_amount)
    ) {
        errors.push("Disbursement amount must be a valid number.");
    }

    return errors;
};

export const validateUpdateRAOD = (data) => {
    const errors = [];

    if (
        data.obligation_amount != null &&
        isNaN(data.obligation_amount)
    ) {
        errors.push("Obligation amount must be a valid number.");
    }

    if (
        data.disbursement_amount != null &&
        isNaN(data.disbursement_amount)
    ) {
        errors.push("Disbursement amount must be a valid number.");
    }

    return errors;
};