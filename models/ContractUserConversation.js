const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const ContractUserConversation = sequelize.define("ContractUserConversation", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  conversationId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = ContractUserConversation;
