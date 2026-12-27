import "./load-env.js";
import { pool } from "../src/db/index.js";
import { hashPassword } from "../src/utils/password.js";

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const name = process.env.ADMIN_NAME?.trim() || "Admin";
  const password = process.env.ADMIN_PASSWORD;

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set ADMIN_EMAIL to a valid email address");
  }
  if (!password) {
    throw new Error("Set ADMIN_PASSWORD without placing it in the command history");
  }

  const existing = await pool.query(
    "SELECT role FROM users WHERE LOWER(login_id) = $1 LIMIT 1",
    [email]
  );
  if (existing.rowCount > 0) {
    throw new Error(`An account already exists for ADMIN_EMAIL (role: ${existing.rows[0].role}); no changes made`);
  }

  try {
    await pool.query(
      `INSERT INTO users (name, login_id, role, password_hash)
       VALUES ($1, $2, 'admin', $3)`,
      [name, email, hashPassword(password)]
    );
  } catch (error) {
    if (error?.code === "23505") {
      throw new Error("An account already exists for ADMIN_EMAIL; no changes made");
    }
    throw error;
  }

  console.log("Admin account created.");
}

try {
  await createAdmin();
} catch (error) {
  console.error(`Admin account creation failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
