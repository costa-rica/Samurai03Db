const sequelize = require("./_connection");
const User = require("./User");
const UserData = require("./UserData");
const Conversation = require("./Conversation");
const Message = require("./Message");
const ContractUserConversation = require("./ContractUserConversation");

module.exports = {
  sequelize,
  User,
  UserData,
  Conversation,
  Message,
  ContractUserConversation,
};
require("./_associations");
