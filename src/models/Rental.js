const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");
const Car = require("./Car");

const Rental = sequelize.define("Rental", {
    start_date: { type: DataTypes.DATEONLY },
    end_date: { type: DataTypes.DATEONLY },
    total_price: { type: DataTypes.INTEGER, defaultValue: 0 },
    status: { type: DataTypes.STRING, defaultValue: "pending" },
}); 

//Relasi
User.hasMany(Rental, {foreignKey: "user_id"});
Rental.belongsTo(User, {foreignKey: "user_id"});

Car.hasMany(Rental, {foreignKey: "car_id"});
Rental.belongsTo(Car, {foreignKey: "car_id"});

module.exports = Rental;
