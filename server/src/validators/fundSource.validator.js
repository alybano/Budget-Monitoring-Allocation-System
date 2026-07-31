export const validateCreateFundSource = (data) => {
    const errors = [];

    if (!data.fund_code || data.fund_code.trim() === "") {
        errors.push("Fund code is required.");
    }

    if (!data.fund_name || data.fund_name.trim() === "") {
        errors.push("Fund name is required.");
    }

    return errors;
};

export const validateUpdateFundSource = (data) => {
    const errors = [];

    if (
        data.fund_code !== undefined &&
        data.fund_code.trim() === ""
    ) {
        errors.push("Fund code cannot be empty.");
    }

    if (
        data.fund_name !== undefined &&
        data.fund_name.trim() === ""
    ) {
        errors.push("Fund name cannot be empty.");
    }

    return errors;
};