let reservations = require('../../reservations.json');

exports.fetchReservations = () => {
    return reservations;
}

exports.fetchReservationById = (id) => {
    return reservations.find((reservation) => reservation.id === id);
}

exports.fetchReservationsByParkingId = (parkingId) => {
    return reservations.find((reservation) => reservation.parkingId === parkingId);
}

exports.fetchReservationForSpecificParking = (parkingId, reservationId) => {
    return reservations.find((reservation) => reservation.parkingId === parkingId && reservationId === reservationId);
}

exports.saveReservation = (reservation) => {
    reservations.push(reservation);
    return reservation;
}

exports.updateReservation = (id, data) => {
    const index = reservations.findIndex(reservation => reservation.id === id);
    if (index === -1) return null;

    reservations[index] = {...reservations[index], ...data};
    return reservations[index];
}

exports.deleteReservation = (id) => {
    const originalLength = reservations.length;
    reservations = reservations.filter(reservation => reservation.id !== id);
    return reservations.length < originalLength;
}