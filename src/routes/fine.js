const express = require("express");
const router = express.Router();

const { addFine, getFineByRental } = require("../controllers/fineController");

const { verifyToken } = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");

router.post("/", verifyToken, requireRole(["admin", "petugas"]), addFine);
router.get("/:rental_id", verifyToken, requireRole(["admin", "petugas"]), getFineByRental);

module.exports = router;    