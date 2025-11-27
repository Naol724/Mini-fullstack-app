const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",   // default MAMP password
  database: "testdb",
         // MAMP MySQL PORT
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Error:", err);
  } else {
    console.log("MySQL Connected Successfully!");
  }
});

module.exports = db;
