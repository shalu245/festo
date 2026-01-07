if(process.env.NODE_ENV!="production"){
require('dotenv').config();
}
const PORT = process.env.PORT || 3000;
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Student registration
app.post("/register", (req, res) => {
  const { name, email, event, college } = req.body;
  db.query(
    "INSERT INTO registrations VALUES (NULL, ?, ?, ?, ?)",
    [name, email, event, college],
    () => res.send("Registration Successful")
  );
});

// Admin login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "SELECT * FROM admin WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (result.length > 0) res.send(true);
      else res.send(false);
    }
  );
});

// Admin dashboard
app.get("/registrations", (req, res) => {
  db.query("SELECT * FROM registrations", (err, result) => {
    if (err) {
      console.log(err);
      res.send([]);
    } else {
      res.send(result);
    }
  });
});

// Start server
app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
// Delete registration by id
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM registrations WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        res.send("Delete failed");
      } else {
        res.send("Deleted successfully");
      }
    }
  );
});
// ROLE BASED LOGIN
app.post("/role-login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length > 0) {
        res.json(result[0]); // role ke sath data
      } else {
        res.json({ error: true });
      }
    }
  );
});
