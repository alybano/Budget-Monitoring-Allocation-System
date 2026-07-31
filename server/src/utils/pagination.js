export const getPagination = (
    page = 1,
    limit = 10
) => {

    const currentPage = Number(page);
    const currentLimit = Number(limit);

    const skip = (currentPage - 1) * currentLimit;

    return {
        skip,
        take: currentLimit,
        currentPage,
        currentLimit
    };

};

export const getPaginationMeta = (
    totalRecords,
    currentPage,
    currentLimit
) => {

    return {
        totalRecords,
        totalPages: Math.ceil(totalRecords / currentLimit),
        currentPage,
        currentLimit
    };

};