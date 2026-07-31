import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

export const getAllRAODEntries = async () => {
    const query = `
        SELECT
            r.raod_id,
            r.transaction_date,
            r.reference_no,
            r.particulars,
            r.obligation_amount,
            r.disbursement_amount,
            r.remarks,
            r.created_at,
            r.updated_at,

            b.allocation_id,
            b.office_name,
            b.account_name,
            b.fiscal_year,

            f.fund_name,

            CONCAT(
                u.first_name,
                ' ',
                u.last_name
            ) AS created_by

        FROM raod_entries r
        JOIN budget_allocations b
            ON r.allocation_id = b.allocation_id
        JOIN fund_sources f
            ON b.fund_id = f.fund_id
        LEFT JOIN users u
            ON r.created_by = u.user_id

        ORDER BY r.transaction_date DESC;
    `;

    const { rows } = await pool.query(query);
    return rows;
};

export const getRAODEntryById = async (id) => {
    const query = `
        SELECT *
        FROM raod_entries
        WHERE raod_id = $1;
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
        throw new ApiError(404, "RAOD entry not found.");
    }

    return rows[0];
};

export const createRAODEntry = async (data) => {
    const query = `
        INSERT INTO raod_entries (
            allocation_id,
            transaction_date,
            reference_no,
            particulars,
            obligation_amount,
            disbursement_amount,
            remarks,
            created_by
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *;
    `;

    const values = [
        data.allocation_id,
        data.transaction_date,
        data.reference_no,
        data.particulars,
        data.obligation_amount,
        data.disbursement_amount,
        data.remarks,
        data.created_by
    ];

    const { rows } = await pool.query(query, values);

    return rows[0];
};

export const updateRAODEntry = async (id, data) => {
    const query = `
        UPDATE raod_entries
        SET
            allocation_id = $1,
            transaction_date = $2,
            reference_no = $3,
            particulars = $4,
            obligation_amount = $5,
            disbursement_amount = $6,
            remarks = $7,
            updated_at = CURRENT_TIMESTAMP
        WHERE raod_id = $8
        RETURNING *;
    `;

    const values = [
        data.allocation_id,
        data.transaction_date,
        data.reference_no,
        data.particulars,
        data.obligation_amount,
        data.disbursement_amount,
        data.remarks,
        id
    ];

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
        throw new ApiError(404, "RAOD entry not found.");
    }

    return rows[0];
};

export const deleteRAODEntry = async (id) => {
    const query = `
        DELETE FROM raod_entries
        WHERE raod_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
        throw new ApiError(404, "RAOD entry not found.");
    }

    return rows[0];
};