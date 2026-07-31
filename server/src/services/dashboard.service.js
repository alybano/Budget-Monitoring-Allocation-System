import pool from "../config/db.js";

/**
 * Dashboard Summary
 */
export const getDashboardData = async () => {
    const [
        monthlyTrend,
        fundSummary,
        recentRAOD,
        recentRBUD,
        budgetStatus
    ] = await Promise.all([
        getMonthlyTrend(),
        getFundSummary(),
        getRecentRAOD(),
        getRecentRBUD(),
        getBudgetStatus()
    ]);

    return {
        monthlyTrend,
        fundSummary,
        recentRAOD,
        recentRBUD,
        budgetStatus
    };
};

/**
 * Monthly Trend
 */
export const getMonthlyTrend = async () => {
    const query = `
        SELECT
            EXTRACT(MONTH FROM transaction_date) AS month_number,
            TO_CHAR(transaction_date, 'Mon') AS month,
            COALESCE(SUM(obligation_amount), 0) AS obligation
        FROM raod_entries
        GROUP BY
            EXTRACT(MONTH FROM transaction_date),
            TO_CHAR(transaction_date, 'Mon')
        ORDER BY
            EXTRACT(MONTH FROM transaction_date);
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Fund Summary
 */
export const getFundSummary = async () => {
    const query = `
        SELECT
            fs.fund_code,
            COUNT(ba.allocation_id) AS total_allocations,
            COALESCE(SUM(ba.allotment), 0) AS total_allotment
        FROM fund_sources fs
        LEFT JOIN budget_allocations ba
            ON fs.fund_id = ba.fund_id
        GROUP BY fs.fund_code
        ORDER BY fs.fund_code;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Recent RAOD
 */
export const getRecentRAOD = async () => {
    const query = `
        SELECT *
        FROM raod_entries
        ORDER BY transaction_date DESC
        LIMIT 5;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Recent RBUD
 */
export const getRecentRBUD = async () => {
    const query = `
        SELECT *
        FROM rbud_entries
        ORDER BY transaction_date DESC
        LIMIT 5;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Budget Status
 */
export const getBudgetStatus = async () => {
    const query = `
        SELECT
            allocation_id,
            office_name,
            uacs_code,
            account_name,
            appropriation,
            allotment,
            obligated,
            disbursed,
            balance,
            remarks
        FROM budget_allocations
        ORDER BY office_name ASC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};