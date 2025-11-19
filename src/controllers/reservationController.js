const reservationService = require("../services/reservationService");

exports.getReservations = (req, res) => {
    res.json(reservationService.getReservations());
};

exports.getReservation = (req, res) => {
    const id = parseInt(req.params.id);
    const reservation = reservationService.getReservationById(id);
    if (!reservation) {

        return res.status(404).json({
            error: "Réservation non trouvée"
        });
    }
    res.json(reservation);
};

exports.getReservationsByParking = (req, res) => {
    const parkingId = parseInt(req.params.parkingId);
    res.json(reservationService.getReservationsByParkingId(parkingId));
};

exports.getReservationForSpecificParking = (req, res) => {
    const parkingId = parseInt(req.params.parkingId);
    const reservationId = parseInt(req.params.reservationId);
    const reservation = reservationService.getReservationForSpecificParking(parkingId, reservationId);
    if (!reservation) {
        return res.status(404).json({
            error: "Réservation non trouvée"
        });
    }
    res.json(reservation);
};

exports.createReservation = (req, res) => {
    const reservation = reservationService.createReservation(req.body);
    res.status(201).json(reservation);
};

exports.updateReservation = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = reservationService.updateReservation(id, req.body);
    if (!updated) {
        return res.status(404).json({
            error: "Réservation non trouvée"
        });
    }
    res.json(updated);
};

exports.deleteReservation = (req, res) => {
    const id = parseInt(req.params.id);
    const success = reservationService.deleteReservation(id);
    if (!success) {
        return res.status(404).json({
            error: "Réservation non trouvée"
        });
    }
    res.json({message: "Réservation supprimée"});
};
