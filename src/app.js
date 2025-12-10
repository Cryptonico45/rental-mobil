const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const sequelize = require("./config/db");
const carRoutes = require("./routes/car");
const rentalRoutes = require("./routes/rental");
const fineRoutes = require("./routes/fine");
const paymentRoutes = require("./routes/payment");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/fines", fineRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/uploads", express.static("uploads"));

sequelize.sync({ force: false }).then(() => {
    console.log("Database synchronized");
});

module.exports = app;

