const express = require("express");

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ===============================
// PUBLIC ROUTES
// ===============================

router.post("/signup", registerUser);

router.post("/login", loginUser);

// ===============================
// PROTECTED ROUTE
// ===============================

router.get("/me", protect, (req, res) => {
  res.json(req.user);
});

module.exports = router;