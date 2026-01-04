const { DataTypes } = require("sequelize");

const sequelize = require("../util/db");

const Application = sequelize.define("application", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  roll: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: DataTypes.STRING,
  whatsApp: DataTypes.STRING,
  domain: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  resumeUrl: DataTypes.STRING,
  portfolio: DataTypes.STRING,
  linkedIn: DataTypes.STRING,
  github: DataTypes.STRING,
  otherLinks: DataTypes.TEXT,
  pastExperience: DataTypes.TEXT,
  otherSocieties: DataTypes.STRING,
  howDidYouHear: DataTypes.STRING,
  referral: DataTypes.STRING,
});

module.exports = Application;
