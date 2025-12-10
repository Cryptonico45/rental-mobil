const Rental = require("../models/Rental");
const Car = require("../models/Car");

//CREATE RENTAL (oleh peminjam)
exports.createRental = async (req, res) => {
    try {
        const { car_id, start_date, end_date } = req.body;
        const user_id = req.user.id;

        //ambil harga mobil
        const car = await Car.findByPk(car_id);
        if (!car) {
            return res.status(404).json({ message: "Car not found" });
        }

        if (car.status !== 'available') {
            return res.status(400).json({ message: "Car is not available" });
        }

        // hitung total harga
        const days = (new Date(end_date) - new Date(start_date)) / (1000 * 60 * 60 * 24) + 1;
        const total_price = days * car.price_per_day;

        const rental = await Rental.create({
            user_id,
            car_id,
            start_date,
            end_date,
            total_price,
        });

        res.json({
            message: "Rental created successfully",
            rental
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

// GET ALL RENTALS (admin/petugas bisa lihat semua, peminjam hanya bisa lihat rental sendiri)
exports.getAllRentals = async (req, res) => {
    try {
        let rentals;
        if (req.user.role === "peminjam") {
            rentals = await Rental.findAll({
                where: { user_id: req.user.id }, include: Car
            });
        } else {
            rentals = await Rental.findAll({ include: [Car, 'User'] });
        }

        res.json(rentals);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

//APPROVE RENTAL (admin/petugas)
exports.approveRental = async (req, res) => {
    try {
        const { id } = req.params;
        const rental = await Rental.findByPk(id);
        if (!rental) {
            return res.status(404).json({ message: "Rental not found" });
        }
        rental.status = "approved";
        await rental.save();

        // ubah status mobil
        const car = await Car.findByPk(rental.car_id);
        car.status = "rented";
        await car.save();
        res.json({
            message: "Rental approved successfully",
            rental
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};

//RETURN RENTAL (petugas/admin)
exports.returnRental = async (req, res) => {
    try {
        const { id } = req.params;
        const rental = await Rental.findByPk(id);
        if (!rental) {
            return res.status(404).json({ message: "Rental not found" });
        }
        rental.status = "completed";
        await rental.save();

        // ubah status mobil
        const car = await Car.findByPk(rental.car_id);
        car.status = "available";
        await car.save();
        res.json({
            message: "Rental returned successfully",
            rental
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};
