import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

export const getAllBudgetAllocations = async () => {
    const query = `
        SELECT
            b.allocation_id,
            b.fiscal_year,
            b.office_name,
            b.uacs_code,
            b.account_name,
            b.appropriation,
            b.allotment,
            b.remarks,
            b.created_at,
            b.updated_at,

            f.fund_id,
            f.fund_name,

            CONCAT(
                u.first_name,
                ' ',
                u.last_name
            ) AS created_by

        FROM budget_allocations b
        JOIN fund_sources f
            ON b.fund_id = f.fund_id
        LEFT JOIN users u
            ON b.created_by = u.user_id

        ORDER BY
            b.fiscal_year DESC,
            b.office_name ASC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

export const getBudgetAllocationById = async (id) => {
    const query = `
        SELECT *
        FROM budget_allocations
        WHERE allocation_id = $1;
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
        throw new ApiError(404, "Budget allocation not found.");
    }

    return rows[0];
};

export const createBudgetAllocation = async (data) => {
    const query = `
        INSERT INTO budget_allocations (
            fund_id,
            fiscal_year,
            office_name,
            uacs_code,
            account_name,
            appropriation,
            allotment,
            remarks,
            created_by
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING *;
    `;

    const values = [
        data.fund_id,
        data.fiscal_year,
        data.office_name,
        data.uacs_code,
        data.account_name,
        data.appropriation,
        data.allotment,
        data.remarks,
        data.created_by
    ];

    const { rows } = await pool.query(query, values);

    return rows[0];
};

export const updateBudgetAllocation = async (id, data) => {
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
            remarks = $8,
            updated_at = CURRENT_TIMESTAMP
        WHERE allocation_id = $9
        RETURNING *;
    `;

    const values = [
        data.fund_id,
        data.fiscal_year,
        data.office_name,
        data.uacs_code,
        data.account_name,
        data.appropriation,
        data.allotment,
        data.remarks,
        id
    ];

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
        throw new ApiError(404, "Budget allocation not found.");
    }

    return rows[0];
};

export const deleteBudgetAllocation = async (id) => {
    const query = `
        DELETE FROM budget_allocations
        WHERE allocation_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
        throw new ApiError(404, "Budget allocation not found.");
    }

    return rows[0];
};
