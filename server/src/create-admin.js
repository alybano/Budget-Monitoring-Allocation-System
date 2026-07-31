import bcrypt from "bcrypt";
import pool from "./config/db.js";

const createAdmin = async () => {
  try {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await pool.query(
      `
      INSERT INTO users (
        first_name,
        middle_name,
        last_name,
        username,
        email,
        password,
        role,
        status
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      `,
      [
        "System",
        "",
        "Administrator",
        "admin",
        "admin@budgetsystem.com",
        hashedPassword,
        "Administrator",
        "Active",
      ]
    );

    console.log("✅ Administrator account created.");
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
};

createAdmin();