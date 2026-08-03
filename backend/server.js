const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect to MySQL
db.connect((err) => {

    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {

        console.log("Database Connected");

        // Create users table if it doesn't exist
        db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100),
                password VARCHAR(100)
            )
        `, (err) => {

            if (err) {
                console.log("Table Creation Failed");
                console.log(err);
            } else {
                console.log("Users Table Ready");
            }

        });

    }

});

// Test API
app.get("/", (req, res) => {

    res.send("Backend Running");

});

// Login API
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    db.query(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, password],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "User Saved Successfully"
            });

        }
    );

});

// Start Server
app.listen(3000, () => {

    console.log("Server Running On Port 3000");

});
