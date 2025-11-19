const express = require("express");
const app = express();

app.use(express.json());

const parkingRoutes = require("./routes/parkingRouter");
const reservationRoutes = require("./routes/reservationRouter");

app.use("/api/parkings", parkingRoutes);
app.use("/api/reservations", reservationRoutes);

app.listen(4500, () => {
    console.log("Serveur à l'écoute sur port 4500");
});