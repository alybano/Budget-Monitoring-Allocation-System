import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

export const getAllBudgetBreakdowns = async () => {
    const query = `
        SELECT
            ba.*,
            fs.fund_code,
            fs.fund_name,
            CONCAT(u.first_name, ' ', u.last_name) AS created_by_name
        FROM budget_allocations ba
        INNER JOIN fund_sources fs
            ON ba.fund_id = fs.fund_id
        LEFT JOIN users u
            ON ba.created_by = u.user_id
        ORDER BY ba.allocation_id ASC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

export const getBudgetBreakdownById = async (id) => {
    const query = `
        SELECT
            ba.*,
            fs.fund_code,
            fs.fund_name,
            CONCAT(u.first_name, ' ', u.last_name) AS created_by_name
        FROM budget_allocations ba
        INNER JOIN fund_sources fs
            ON ba.fund_id = fs.fund_id
        LEFT JOIN users u
            ON ba.created_by = u.user_id
        WHERE ba.allocation_id = $1;
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
        throw new ApiError(404, "Budget breakdown not found.");
    }

    return rows[0];
};

export const createBudgetBreakdown = async (data) => {
    const {
        fund_id,
        fiscal_year,
        office_name,
        uacs_code,
        account_name,
        appropriation,
        allotment,
        obligated,
        disbursed,
        balance,
        remarks,
        created_by
    } = data;

    const query = `
        INSERT INTO budget_allocations (
            fund_id,
            fiscal_year,
            office_name,
            uacs_code,
            account_name,
            appropriation,
            allotment,
            obligated,
            disbursed,
            balance,
            remarks,
            created_by
        )
        VALUES (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
        )
        RETURNING *;
    `;

    const values = [
        fund_id,
        fiscal_year,
        office_name,
        uacs_code,
        account_name,
        appropriation,
        allotment,
        obligated,
        disbursed,
        balance,
        remarks,
        created_by
    ];

    const { rows } = await pool.query(query, values);

    return rows[0];
};

export const updateBudgetBreakdown = async (id, data) => {
    await getBudgetBreakdownById(id);

    const {
        fund_id,
        fiscal_year,
        office_name,
        uacs_code,
        account_name,
        appropriation,
        allotment,
        obligated,
        disbursed,
        balance,
        remarks
    } = data;

    const query = `
        UPDATE budget_allocations
        SET
            fund_id = $1,
            fiscal_year = $2,
            office_name = $3,
            uacs_code = $4,
            account_name = $5,
            appropriation = $6,
            allotment = $7,
            obligated = $8,
            disbursed = $9,
            balance = $10,
            remarks = $11,
            updated_at = CURRENT_TIMESTAMP
        WHERE allocation_id = $12
        RETURNING *;
    `;

    const values = [
        fund_id,
        fiscal_year,
        office_name,
        uacs_code,
        account_name,
        appropriation,
        allotment,
        obligated,
        disbursed,
        balance,
        remarks,
        id
    ];

    const { rows } = await pool.query(query, values);

    return rows[0];
};

export const deleteBudgetBreakdown = async (id) => {
    await getBudgetBreakdownById(id);

    await pool.query(
        `DELETE FROM budget_allocations WHERE allocation_id = $1`,
        [id]
    );

    return;
};