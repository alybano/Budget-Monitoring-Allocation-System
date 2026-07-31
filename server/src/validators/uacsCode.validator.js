export const validateUACSCode = (data) => {

    const {
        uacs_code,
        accounts_title
    } = data;

    if (!uacs_code || uacs_code.trim() === "") {
        throw new Error("UACS Code is required.");
    }

    if (!accounts_title || accounts_title.trim() === "") {
        throw new Error("Account Title is required.");
    }

    return true;

};