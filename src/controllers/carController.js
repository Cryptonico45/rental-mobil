const Car = require("../models/Car");

// upload image
exports.uploadCarImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        const car = await Car.findByPk(req.params.id);
        if (!car) {
            return res.status(404).json({ error: "Car not found" });
        }

        car.image_url = req.file.filename;
        await car.save();

        res.json({
            message: "Image uploaded successfully",
            image_url: req.file.filename
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create 
exports.createCar = async (req, res) => {
    try {
        console.log("Create Car Body:", req.body);
        const { name, brand, plate_number, price_per_day } = req.body;

        const car = await Car.create({
            name,
            brand,
            plate_number,
            price_per_day,
        });

        console.log("Created car:", car.toJSON());

        res.json({
            message: "Car created successfully",
            car
        });
    } catch (err) {
        console.error("Create Car Error:", err);
        res.status(500).json({ error: err.message });
    }
};

// Read all
exports.getCar = async (req, res) => {
    try {
        const cars = await Car.findAll();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update
exports.updateCar = async (req, res) => {
    try {
        const { id } = req.params;

        await Car.update(req.body, { where: { id } });

        res.json({ message: "Car updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete
exports.deleteCar = async (req, res) => {
    try {
        const { id } = req.params;
        await Car.destroy({ where: { id } });
        res.json({ message: "Car deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
