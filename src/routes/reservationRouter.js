const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationController");

router.get("/", reservationController.getReservations);
router.get("/:id", reservationController.getReservation);
router.put("/:id", reservationController.updateReservation);
router.delete("/:id", reservationController.deleteReservation);

router.get("/parking/:parkingId", reservationController.getReservationsByParking);
router.get("/parking/:parkingId/:reservationId", reservationController.getReservationForSpecificParking);
router.post("/parking/:parkingId", reservationController.createReservation);

module.exports = router;
