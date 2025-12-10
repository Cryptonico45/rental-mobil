const Fine = require("../models/Fine");
const Rental = require("../models/Rental");

const LATE_FEE_PER_DAY = 100000; // 100k per hari
const DAMAGE_FEE = 1000000; // 1jt per rusak
const SCRATCH_FEE = 500000; // 500k per scratch

// tambah denda
exports.addFine = async (req, res) => {
    try {
        const { rental_id, late_days, damage, scratch } = req.body;

        const rental = await Rental.findByPk(rental_id);
        if (!rental) {
            return res.status(404).json({
                error: "Rental not found"
            });
        }

        const late_fee = late_days * LATE_FEE_PER_DAY;
        const damage_fee = damage ? DAMAGE_FEE : 0;
        const scratch_fee = scratch ? SCRATCH_FEE : 0;
        const total_fine = late_fee + damage_fee + scratch_fee;

        const fine = await Fine.create({
            rental_id,
            late_days,
            late_fee,
            damage,
            scratch,
            total_fine,
        });

        res.json({
            message: "Fine added successfully",
            fine
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

// lihat denda per rental
exports.getFineByRental = async (req, res) => {
    try {
        const { rental_id } = req.params;
        const fine = await Fine.findOne({ where: { rental_id } });
        if (!fine) {
            return res.status(404).json({
                error: "Fine not found"
            });
        }
        res.json(fine);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

    