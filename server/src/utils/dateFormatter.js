export const formatDate = (date) => {

    if (!date) return null;

    return new Date(date).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

};

export const formatDateTime = (date) => {

    if (!date) return null;

    return new Date(date).toLocaleString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

};