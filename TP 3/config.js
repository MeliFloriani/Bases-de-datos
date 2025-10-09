require('dotenv').config();

const config = {
  port: process.env.PORT,
  mode: process.env.MODE
};

module.exports = config;
