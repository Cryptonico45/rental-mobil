const express = require("express");
const router = express.Router();

const { createRental, getAllRentals, approveRental, returnRental } = require("../controllers/rentalController");

const { verifyToken } = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");

router.post('/', verifyToken, requireRole(["peminjam"]), createRental);
router.get('/', verifyToken, getAllRentals);
router.put('/approve/:id', verifyToken, requireRole(["admin", "petugas"]), approveRental);
router.put('/return/:id', verifyToken, requireRole(["admin", "petugas"]), returnRental);

module.exports = router;    