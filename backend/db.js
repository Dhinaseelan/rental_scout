const { Pool } = require("pg");
const pool = new Pool({
  connectionString:
    "postgres://postgres:kathir@1234@localhost:5432/rental_scout",
});
module.exports = pool;
