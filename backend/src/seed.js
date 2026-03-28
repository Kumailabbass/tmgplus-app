require('dotenv').config();
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
async function seed() {
  const a=await bcrypt.hash('admin123',10); const u=await bcrypt.hash('user123',10);
  await pool.query(`INSERT INTO users(name,mobile,password,role,kyc_status,account_status,balance) VALUES('Admin','9999999999',$1,'admin','approved','active',0),('Monika Mahadev Shinde','9474652990',$2,'user','approved','active',50000),('Rahul Sharma','8888888888',$2,'user','pending','inactive',0) ON CONFLICT(mobile) DO NOTHING`,[a,u]);
  console.log('Done! Admin:9999999999/admin123  User:9474652990/user123');
  process.exit(0);
}
seed().catch(e=>{ console.error(e); process.exit(1); });
