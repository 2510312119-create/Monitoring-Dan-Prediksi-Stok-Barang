const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Item = sequelize.define('Item', {
    name: { type: DataTypes.STRING, allowNull: false },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 },
    demand: { type: DataTypes.FLOAT },
    orderCost: { type: DataTypes.FLOAT },
    holdingCost: { type: DataTypes.FLOAT },
    image: { type: DataTypes.STRING, defaultValue: 'default.jpg' }
});

module.exports = Item;