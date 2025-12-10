const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Car = sequelize.define('Car', {
    name : { type : DataTypes.STRING},
    brand : {type : DataTypes.STRING},
    plate_number : {type : DataTypes.STRING, unique : true},
    price_per_day : {type : DataTypes.INTEGER},
    status : {type : DataTypes.STRING, defaultValue: 'available'},
    image_url : {type : DataTypes.TEXT},
});

module.exports = Car;
