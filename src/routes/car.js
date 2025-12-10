const express = require("express");
const router = express.Router();

const { createCar, getCar, updateCar, deleteCar, uploadCarImage } = require("../controllers/carController");
const { verifyToken } = require("../middlewares/authMiddleware"); // <-- FIX
const { requireRole } = require("../middlewares/roleMiddleware");

const upload = require("../middlewares/uploadMiddleware");

router.post("/", verifyToken, requireRole(["admin"]), upload.none(), createCar);
router.get("/", verifyToken, getCar);
router.put("/:id", verifyToken, requireRole(["admin"]), upload.none(), updateCar);
router.delete("/:id", verifyToken, requireRole(["admin"]), deleteCar);
router.post("/upload/:id", verifyToken, requireRole(["admin"]), upload.single('image'), uploadCarImage);

module.exports = router;
