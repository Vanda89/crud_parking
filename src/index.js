const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Accept");

    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }

    next();
});

const apiRouter = require("./routes/router");

app.use("/api", apiRouter);


app.listen(4500, () => {
    console.log("Serveur à l'écoute sur port 4500");
});