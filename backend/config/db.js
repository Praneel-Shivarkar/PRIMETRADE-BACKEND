const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "primetrade",
  password: "Praneel0106",
  port: 5432,
});

module.exports = pool;