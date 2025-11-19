const parkingRepository = require("../repositories/parkingRepository");

exports.getParkings = () => {
    return parkingRepository.fetchParkings();
}

exports.getParkingById = (id) => {
    return parkingRepository.fetchById(id);
}

exports.createParking = (parking) => {
    return parkingRepository.saveParking(parking);
}

exports.deleteParking = (id) => {
    return parkingRepository.deleteParking(id);
}

exports.updateParking = (id, data) => {
    return parkingRepository.updateParking(id, data);
}