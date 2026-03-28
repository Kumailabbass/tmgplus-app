const express = require('express');
const { pool } = require('../index');
const router = express.Router();
const isAdmin = (req, res, next) => { if (!req.session.userId || req.session.role !== 'admin') return res.status(403).json({ message: 'Forbidden' }); next(); };
router.get('/', isAdmin, async (req, res) => { try { const r = await pool.query('SELECT id,name,mobile,role,kyc_status,account_status,balance,borrowed_funds,is_vip,created_at FROM users ORDER BY created_at DESC'); res.json(r.rows); } catch(e) { res.status(500).json({ message: 'Server error' }); } });
router.patch('/:id', isAdmin, async (req, res) => {
  try {
    const { balance, accountStatus, kycStatus, isVip } = req.body;
    const fields = []; const values = []; let i = 1;
    if (balance !== undefined) { fields.push(`balance=$${i++}`); values.push(balance); }
    if (accountStatus !== undefined) { fields.push(`account_status=$${i++}`); values.push(accountStatus); }
    if (kycStatus !== undefined) { fields.push(`kyc_status=$${i++}`); values.push(kycStatus); }
    if (isVip !== undefined) { fields.push(`is_vip=$${i++}`); values.push(isVip); }
    if (!fields.length) return res.status(400).json({ message: 'Nothing to update' });
    values.push(req.params.id);
    await pool.query(`UPDATE users SET ${fields.join(',')} WHERE id=$${i}`, values);
    res.json({ message: 'Updated' });
  } catch(e) { res.status(500).json({ message: 'Server error' }); }
});
module.exports = router;
