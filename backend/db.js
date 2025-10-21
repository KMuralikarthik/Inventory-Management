const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "inventory_db"
});

db.connect((err) => {
  if (err) console.log("Database Connection Failed:", err);
  else console.log("✅ Connected to MySQL Database");
});

module.exports = db;