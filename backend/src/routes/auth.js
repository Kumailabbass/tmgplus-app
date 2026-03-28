const express = require('express');
const bcrypt = require('bcryptjs');
const { pool } = require('../index');
const router = express.Router();
const INVITE_CODES = ['888888','777777','999999'];

router.post('/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;
    const r = await pool.query('SELECT * FROM users WHERE mobile=$1', [mobile]);
    const user = r.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid mobile or password' });
    req.session.userId = user.id; req.session.role = user.role;
    res.json({ id: user.id, name: user.name, mobile: user.mobile, role: user.role, kycStatus: user.kyc_status, accountStatus: user.account_status, balance: user.balance, borrowedFunds: user.borrowed_funds, isVip: user.is_vip });
  } catch(e) { res.status(500).json({ message: 'Server error' }); }
});

router.post('/register', async (req, res) => {
  try {
    const { name, mobile, password, inviteCode } = req.body;
    if (!INVITE_CODES.includes(inviteCode)) return res.status(400).json({ message: 'Invalid invite code' });
    const ex = await pool.query('SELECT id FROM users WHERE mobile=$1', [mobile]);
    if (ex.rows.length) return res.status(400).json({ message: 'Mobile already registered' });
    const hash = await bcrypt.hash(password, 10);
    const r = await pool.query('INSERT INTO users(name,mobile,password,invite_code) VALUES($1,$2,$3,$4) RETURNING *', [name, mobile, hash, inviteCode]);
    const user = r.rows[0];
    req.session.userId = user.id; req.session.role = user.role;
    res.json({ id: user.id, name: user.name, mobile: user.mobile, role: user.role, kycStatus: user.kyc_status });
  } catch(e) { res.status(500).json({ message: 'Server error' }); }
});

router.get('/me', async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  try {
    const r = await pool.query('SELECT * FROM users WHERE id=$1', [req.session.userId]);
    const u = r.rows[0];
    if (!u) return res.status(401).json({ message: 'Not found' });
    res.json({ id: u.id, name: u.name, mobile: u.mobile, role: u.role, kycStatus: u.kyc_status, accountStatus: u.account_status, balance: u.balance, borrowedFunds: u.borrowed_funds, isVip: u.is_vip });
  } catch(e) { res.status(500).json({ message: 'Server error' }); }
});

router.post('/logout', (req, res) => { req.session.destroy(); res.json({ message: 'Logged out' }); });
module.exports = router;
