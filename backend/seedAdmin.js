const pool = require('./config/db');
const bcrypt = require('bcryptjs');

async function seedAdmin() {
    const name = 'admin';
    const email = 'admin@example.com';
    const password = 'admin123';

    const hashed = await bcrypt.hash(password, 10);

    // check if admin exists
    const [rows] = await pool.query(
        `SELECT id FROM users WHERE role = 'ADMIN'`
    );

    if (rows.length > 0) {
        console.log('Admin already exists');
        return;
    }

    await pool.query(
        `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, 'ADMIN')`,
        [name, email, hashed]
    );

    console.log('Admin seeded successfully');
}

seedAdmin().then(() => process.exit());
