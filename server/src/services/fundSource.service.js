import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

export const getAllFundSources = async () => {
    const { rows } = await pool.query(`
        SELECT *
        FROM fund_sources
        ORDER BY fund_code ASC;
    `);

    return rows;
};

export const getFundSourceById = async (id) => {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM fund_sources
        WHERE fund_id = $1;
        `,
        [id]
    );

    if (rows.length === 0) {
        throw new ApiError(404, "Fund source not found.");
    }

    return rows[0];
};

export const createFundSource = async (data) => {
    const { rows } = await pool.query(
        `
        INSERT INTO fund_sources(
            fund_code,
            fund_name,
            description,
            status
        )
        VALUES ($1,$2,$3,$4)
        RETURNING *;
        `,
        [
            data.fund_code,
            data.fund_name,
            data.description,
            data.status || "Active"
        ]
    );

    return rows[0];
};

export const updateFundSource = async (id, data) => {
    const { rows } = await pool.query(
        `
        UPDATE fund_sources
        SET
            fund_code = $1,
            fund_name = $2,
            description = $3,
            status = $4,
            updated_at = CURRENT_TIMESTAMP
        WHERE fund_id = $5
        RETURNING *;
        `,
        [
            data.fund_code,
            data.fund_name,
            data.description,
            data.status,
            id
        ]
    );

    if (rows.length === 0) {
        throw new ApiError(404, "Fund source not found.");
    }

    return rows[0];
};

export const deleteFundSource = async (id) => {
    const { rows } = await pool.query(
        `
        DELETE FROM fund_sources
        WHERE fund_id = $1
        RETURNING *;
        `,
        [id]
    );

    if (rows.length === 0) {
        throw new ApiError(404, "Fund source not found.");
    }

    return rows[0];
};