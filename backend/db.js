const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "kathir@1234",
  host: "localhost",
  port: 5432,
  database: "rental_scout",
});

module.exports = pool;