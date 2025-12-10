const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Rental = require("./Rental");

const Payment = sequelize.define("Payment", {
    amount: { type: DataTypes.INTEGER, defaultValue: 0 },
    pay_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    status: { type: DataTypes.STRING, defaultValue: "belum lunas" },
});

//Relasi
Rental.hasOne(Payment, {foreignKey: "rental_id"});
Payment.belongsTo(Rental, {foreignKey: "rental_id"});

module.exports = Payment;