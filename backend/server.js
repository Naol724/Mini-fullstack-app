const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// CREATE user
app.post("/add-user", (req, res) => {
  const { name, email } = req.body;

  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) return res.json({ status: "error", message: err });
    res.json({ status: "success", message: "User Added!" });
  });
});

// READ all users
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.json({ status: "error", message: err });
    res.json(results);
  });
});

// UPDATE user
app.put("/update-user/:id", (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(sql, [name, email, id], (err, result) => {
    if (err) return res.json({ status: "error", message: err });

    res.json({ status: "success", message: "User Updated!" });
  });
});

// DELETE user
app.delete("/delete-user/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ status: "error", message: err });

    res.json({ status: "success", message: "User Deleted!" });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
