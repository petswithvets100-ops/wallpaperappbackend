const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "wallpaper_db",
    password: "1234567890",
    port: 5432,
});

app.get("/wallpapers", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM wallpapers ORDER BY id"
        );

        res.json(result.rows);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            error: err.message,
        });
    }
});

app.listen(3000, () => {
    console.log("Server Started");
});








// for connecting to the database and fetching data from the wallpapers table, you can use below code snippet. It will return all the wallpapers in the database when you hit the endpoint http://localhost:3000/wallpapers


// const express = require("express");
// const cors = require("cors");
// const { Pool } = require("pg");

// const app = express();

// app.use(cors());
// app.use(express.json());

// const pool = new Pool({
//     user: "postgres",
//     host: "localhost",
//     database: "wallpaper_db",
//     password: "1234567890",
//     port: 5432,
// });

// app.get("/", (req, res) => {
//     res.send("Backend Running new");
// });

// app.listen(3000, () => {
//     console.log("Server Started");
// });










// for basic testing of backend server, you can use below code snippet. It will return "Backend is Working!" when you hit the endpoint http://localhost:3000/



// const express = require("express");

// const app = express();

// app.get("/", (req, res) => {
//     res.send("Backend is Working!");
// });

// app.listen(3000, () => {
//     console.log("Server Started on Port 3000");
// });


