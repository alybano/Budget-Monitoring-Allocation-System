import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

/*
|--------------------------------------------------------------------------
| Get All Tracking Records
|--------------------------------------------------------------------------
*/

export const getAllTracking = async () => {

    const query = `
        SELECT
            bt.*,

            ba.office_name,
            ba.account_name,
            ba.fiscal_year,

            re.reference_no AS raod_reference_no,
            rb.reference_no AS rbud_reference_no,

            CONCAT(
                u.first_name,
                ' ',
                u.last_name
            ) AS tracked_by_name

        FROM budget_tracking bt

        INNER JOIN budget_allocations ba
            ON bt.allocation_id = ba.allocation_id

        LEFT JOIN raod_entries re
            ON bt.raod_id = re.raod_id

        LEFT JOIN rbud_entries rb
            ON bt.rbud_id = rb.rbud_id

        LEFT JOIN users u
            ON bt.tracked_by = u.user_id

        ORDER BY bt.tracking_id ASC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/*
|--------------------------------------------------------------------------
| Get Tracking By ID
|--------------------------------------------------------------------------
*/

export const getTrackingById = async (id) => {

    const query = `
        SELECT
            bt.*,

            ba.office_name,
            ba.account_name,
            ba.fiscal_year,

            re.reference_no AS raod_reference_no,
            rb.reference_no AS rbud_reference_no,

            CONCAT(
                u.first_name,
                ' ',
                u.last_name
            ) AS tracked_by_name

        FROM budget_tracking bt

        INNER JOIN budget_allocations ba
            ON bt.allocation_id = ba.allocation_id

        LEFT JOIN raod_entries re
            ON bt.raod_id = re.raod_id

        LEFT JOIN rbud_entries rb
            ON bt.rbud_id = rb.rbud_id

        LEFT JOIN users u
            ON bt.tracked_by = u.user_id

        WHERE bt.tracking_id = $1;
    `;

    const { rows } = await pool.query(query,[id]);

    if(rows.length===0){
        throw new ApiError(404,"Tracking record not found.");
    }

    return rows[0];
};

/*
|--------------------------------------------------------------------------
| Create Tracking
|--------------------------------------------------------------------------
*/

export const createTracking = async(data)=>{

    const{
        allocation_id,
        raod_id,
        rbud_id,
        tracking_status,
        progress_percentage,
        remarks,
        tracked_by
    }=data;

    const query=`
        INSERT INTO budget_tracking
        (
            allocation_id,
            raod_id,
            rbud_id,
            tracking_status,
            progress_percentage,
            remarks,
            tracked_by
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *;
    `;

    const values=[
        allocation_id,
        raod_id || null,
        rbud_id || null,
        tracking_status,
        progress_percentage,
        remarks,
        tracked_by
    ];

    const {rows}=await pool.query(query,values);

    return rows[0];
};

/*
|--------------------------------------------------------------------------
| Update Tracking
|--------------------------------------------------------------------------
*/

export const updateTracking=async(id,data)=>{

    await getTrackingById(id);

    const{
        allocation_id,
        raod_id,
        rbud_id,
        tracking_status,
        progress_percentage,
        remarks,
        tracked_by
    }=data;

    const query=`
        UPDATE budget_tracking
        SET

            allocation_id=$1,
            raod_id=$2,
            rbud_id=$3,
            tracking_status=$4,
            progress_percentage=$5,
            remarks=$6,
            tracked_by=$7,
            updated_at=CURRENT_TIMESTAMP

        WHERE tracking_id=$8

        RETURNING *;
    `;

    const values=[
        allocation_id,
        raod_id,
        rbud_id,
        tracking_status,
        progress_percentage,
        remarks,
        tracked_by,
        id
    ];

    const {rows}=await pool.query(query,values);

    return rows[0];

};

/*
|--------------------------------------------------------------------------
| Delete Tracking
|--------------------------------------------------------------------------
*/

export const deleteTracking=async(id)=>{

    await getTrackingById(id);

    await pool.query(
        `
        DELETE FROM budget_tracking
        WHERE tracking_id=$1
        `,
        [id]
    );

    return;
};