const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { pool } = require("../index");
const router = express.Router();

const auth = (req, res, next) => {
  if (!req.session.userId)
    return res.status(401).json({ message: "Unauthorized" });
  next();
};

const isAdmin = (req, res, next) => {
  if (req.session.role !== "admin")
    return res.status(403).json({ message: "Forbidden" });
  next();
};

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, "../uploads/chat");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpeg, jpg, png, gif, webp)"));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter,
});

// Get messages for logged-in user (with images)
router.get("/messages", auth, async (req, res) => {
  try {
    const r = await pool.query(
      "SELECT * FROM chat_messages WHERE user_id=$1 ORDER BY created_at ASC",
      [req.session.userId]
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Send message with optional image
router.post("/messages", auth, upload.single("image"), async (req, res) => {
  try {
    const { message, referralCode } = req.body;
    const imageUrl = req.file ? `/uploads/chat/${req.file.filename}` : null;

    // Get user's referral code if not provided
    let finalReferralCode = referralCode;
    if (!finalReferralCode) {
      const userResult = await pool.query(
        "SELECT referral_code FROM users WHERE id=$1",
        [req.session.userId]
      );
      finalReferralCode = userResult.rows[0]?.referral_code;
    }

    const result = await pool.query(
      "INSERT INTO chat_messages(user_id, sender_role, message, image_url, referral_code) VALUES($1, $2, $3, $4, $5) RETURNING *",
      [req.session.userId, "user", message || null, imageUrl, finalReferralCode]
    );

    res.json({ message: "Sent", data: result.rows[0] });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all users with chat history (admin)
router.get("/all-users", isAdmin, async (req, res) => {
  try {
    const r = await pool.query(
      "SELECT DISTINCT u.id, u.name, u.mobile, u.referral_code FROM users u JOIN chat_messages c ON u.id = c.user_id ORDER BY u.name"
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get messages for specific user (admin) - with images
router.get("/messages/:userId", isAdmin, async (req, res) => {
  try {
    const r = await pool.query(
      "SELECT * FROM chat_messages WHERE user_id=$1 ORDER BY created_at ASC",
      [req.params.userId]
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin reply with optional image
router.post(
  "/reply/:userId",
  isAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { message } = req.body;
      const imageUrl = req.file ? `/uploads/chat/${req.file.filename}` : null;

      const result = await pool.query(
        "INSERT INTO chat_messages(user_id, sender_role, message, image_url) VALUES($1, $2, $3, $4) RETURNING *",
        [req.params.userId, "admin", message || null, imageUrl]
      );

      res.json({ message: "Sent", data: result.rows[0] });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// Get user's referral code
router.get("/referral-code", auth, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT referral_code FROM users WHERE id=$1",
      [req.session.userId]
    );
    res.json({ referral_code: result.rows[0]?.referral_code || null });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Generate and send referral code
router.post("/referral-code/generate", auth, async (req, res) => {
  try {
    const generateReferralCode = () => {
      const prefix = "TMG";
      const random = Math.random().toString(36).substring(2, 8).toUpperCase();
      return `${prefix}${random}`;
    };

    const newCode = generateReferralCode();
    const result = await pool.query(
      "UPDATE users SET referral_code=$1 WHERE id=$2 RETURNING referral_code",
      [newCode, req.session.userId]
    );

    res.json({ referral_code: result.rows[0]?.referral_code });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
