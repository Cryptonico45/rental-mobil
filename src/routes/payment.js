const express = require("express");
const router = express.Router();

const { addPayment, getPaymentByRental } = require("../controllers/paymentController");

const { verifyToken } = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");

// petugas/admin input pembayaran
router.post("/", verifyToken, requireRole(["admin", "petugas"]), addPayment);

// semua role bisa lihat pembayaran 
router.get("/:rental_id", verifyToken, getPaymentByRental);

module.exports = router;