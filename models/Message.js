const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const Message = sequelize.define("Message", {
  conversationId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("user", "samurai"),
    allowNull: false,
  },
});

module.exports = Message;
