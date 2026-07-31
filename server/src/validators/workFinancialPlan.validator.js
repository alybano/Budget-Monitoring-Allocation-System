export const validateWorkFinancialPlan = (data) => {

    const {
        description
    } = data;

    if (!description || description.trim() === "") {
        throw new Error("Description is required.");
    }

    return true;
};