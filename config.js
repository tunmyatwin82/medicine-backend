// config.js
const config = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || "mongodb+srv://tunmyatwin:Tmw%4009421068582@drtuncluster.xvzyjtu.mongodb.net/?appName=DrTunCluster",
  JWT_SECRET: process.env.JWT_SECRET || "medicine_store_secret_key_2024"
};

module.exports = config;