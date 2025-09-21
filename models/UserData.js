const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const UserData = sequelize.define("UserData", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pathToFile: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  filename: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = UserData;
