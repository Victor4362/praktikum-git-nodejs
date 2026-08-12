const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello, Palembang!");
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get("/ping", (req, res) => {
    res.send("pong");
});