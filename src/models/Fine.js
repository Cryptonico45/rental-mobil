const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Rental = require("./Rental");

const Fine = sequelize.define("Fine", {
    late_days: { type: DataTypes.INTEGER, defaultValue: 0 },
    late_fee: { type: DataTypes.INTEGER, defaultValue: 0 },
    damage: { type: DataTypes.BOOLEAN, defaultValue: false },
    scratch: { type: DataTypes.BOOLEAN, defaultValue: false },
    total_fine: { type: DataTypes.INTEGER, defaultValue: 0 },
});

//Relasi
Rental.hasOne(Fine, {foreignKey: "rental_id"});
Fine.belongsTo(Rental, {foreignKey: "rental_id"});

module.exports = Fine;