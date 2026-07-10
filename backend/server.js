const express = require("express");
const cors = require("cors");
const pool = require("./db");
const bcrypt = require("bcryptjs");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "rental scout api is running" });
});

app.get("/api/listings", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM listings ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "database error" });
  }
});

app.get("/api/listings/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM listings WHERE id = $1", [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "listing not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "database error" });
  }
});

app.post("/api/listings", async (req, res) => {
  const { title, location, price, bedrooms, description, image_url } = req.body;

  if (!title || !location || !price || !bedrooms || !description) {
    return res.status(400).json({ message: "please fill all required fields" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO listings (title, location, price, bedrooms, description, image_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, location, price, bedrooms, description, image_url],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "database error" });
  }
});
app.put("/api/listings/:id", async (req, res) => {
  const { title, location, price, bedrooms, description, image_url } = req.body;

  if (!title || !location || !price || !bedrooms || !description) {
    return res.status(400).json({ message: "please fill all required fields" });
  }

  try {
    const result = await pool.query(
      `UPDATE listings
       SET title = $1,
           location = $2,
           price = $3,
           bedrooms = $4,
           description = $5,
           image_url = $6
       WHERE id = $7
       RETURNING *`,
      [title, location, price, bedrooms, description, image_url, req.params.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "listing not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "database error" });
  }
});
app.delete("/api/listings/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM listings WHERE id = $1 RETURNING *",
      [req.params.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "listing not found" });
    }

    res.json({ message: "listing deleted", listing: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "database error" });
  }
});
app.post("/api/users/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "name, email, and password are required" });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, passwordHash],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log("POST /api/users/signup error:", error);
    res.status(500).json({ message: "database error" });
  }
});
app.post("/api/users/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    const user = result.rows[0];
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    console.log("POST /api/users/login error:", error);
    res.status(500).json({ message: "database error" });
  }
});
app.listen(5000, () => {
  console.log("server running on http://localhost:5000");
});
