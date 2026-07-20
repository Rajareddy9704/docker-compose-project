const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {

    if (err) {

        console.log("Database Connection Failed");

    } else {

        console.log("Database Connected");

    }

});

app.get("/", (req, res) => {

    res.send("Backend Running");

});

app.post("/login", (req, res) => {

    const { username } = req.body;

    res.json({

        message: "Welcome " + username

    });

});

app.listen(3000, () => {

    console.log("Server Running On Port 3000");

});
