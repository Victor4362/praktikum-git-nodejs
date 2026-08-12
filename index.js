const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello, Palembang!");
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});

app.get("/tentang", (req, res) => {
    res.send("Ini project latihan Git dengan Express.");
});

app.get("/api/status", (req, res) => {
    res.json({ status: "ok", kota: "Palembang" });
});