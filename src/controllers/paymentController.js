const Payment = require("../models/Payment");
const Rental = require("../models/Rental");
const Fine = require("../models/Fine");

// Tambah pembayaran
exports.addPayment = async (req, res) => {
    try {
        const { rental_id, amount } = req.body;

        const rental = await Rental.findByPk(rental_id);
        if (!rental) {
            return res.status(404).json({
                error: "Rental not found"
            });
        }

        // ambil denda jika ada
        const fine = await Fine.findOne({ where: { rental_id } });
        const totalDue = rental.total_price + (fine ? fine.total_fine : 0);

        const paymentStatus = amount >= totalDue ? "lunas" : "belum lunas";

        const payment = await Payment.create({
            rental_id,
            amount,
            status: paymentStatus,
        });

        // update status rental jika lunas
        if (paymentStatus === "lunas") {
            rental.status = "lunas";
            await rental.save();
        }

        res.json({
            message: "Payment successfully",
            payment
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

// Lihat pembayaran per rental
exports.getPaymentByRental = async (req, res) => {
    try {
        const { rental_id } = req.params;
        const payment = await Payment.findOne({ where: { rental_id } });
        if (!payment) {
            return res.status(404).json({
                error: "Payment not found"
            });
        }
        res.json(payment);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

