const express = require("express");
const router = express.Router();
const parkingController = require("../controllers/parkingController");
const reservationController = require("../controllers/reservationController");


router.get("/parkings", parkingController.getParkings);
router.get("/parkings/:id", parkingController.getParkingById);
router.post("/parkings", parkingController.createParking);
router.put("/parkings/:id", parkingController.updateParking);
router.delete("/parkings/:id", parkingController.deleteParking);

router.get("/reservations", reservationController.getReservations);
router.get("/reservations/:id", reservationController.getReservation);
router.put("/reservations/:id", reservationController.updateReservation);
router.delete("/reservations/:id", reservationController.deleteReservation);

router.get("/reservations/parking/:parkingId", reservationController.getReservationsByParking);
router.get(
    "/reservations/parking/:parkingId/:reservationId",
    reservationController.getReservationForSpecificParking
);
router.post("/reservations/parking/:parkingId", reservationController.createReservation);

module.exports = router;
