const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const Conversation = sequelize.define("Conversation", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Conversation;
