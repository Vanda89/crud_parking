const reservationRepository = require("../repositories/reservationRepository");

exports.getReservations = () => {
    return reservationRepository.fetchReservations();
};

exports.getReservationById = (id) => {
    return reservationRepository.fetchReservationById(id);
};

exports.getReservationsByParkingId = (parkingId) => {
    return reservationRepository.fetchReservationsByParkingId(parkingId);
};

exports.getReservationForSpecificParking = (parkingId, reservationId) => {
    return reservationRepository.fetchReservationForSpecificParking(parkingId, reservationId);
};

exports.createReservation = (reservation) => {
    return reservationRepository.saveReservation(reservation);
};

exports.updateReservation = (id, data) => {
    return reservationRepository.updateReservation(id, data);
};

exports.deleteReservation = (id) => {
    return reservationRepository.deleteReservation(id);
};
