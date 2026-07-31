export const validateFundCode = (data) => {

    const {
        fund_code,
        campus
    } = data;

    if (!fund_code || fund_code.trim() === "") {
        throw new Error("Fund Code is required.");
    }

    if (!campus || campus.trim() === "") {
        throw new Error("Campus is required.");
    }

    return true;
};