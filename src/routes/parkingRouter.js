const express = require("express");
const router = express.Router();
const parkingController = require("../controllers/parkingController");

router.get("/", parkingController.getParkings);
router.get("/:id", parkingController.getParkingById);
router.post("/", parkingController.createParking);
router.put("/:id", parkingController.updateParking);
router.delete("/:id", parkingController.deleteParking);

module.exports = router;
