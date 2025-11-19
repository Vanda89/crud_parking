let parkings = require("../../parkings.json");

exports.fetchParkings = () => {
    return parkings;
}

exports.fetchById = (id) => {
    return parkings.find(parking => parking.id === id)
}

exports.saveParking = (parking) => {
    parkings.push(parking);
    return parking;
}

exports.updateParking = (id, data) => {
    const index = parkings.findIndex(parking => parking.id === id)
    if (index === -1) return null;

    parkings[index] = {...parkings[index], ...data};
    return parkings[index];
}

exports.deleteParking = (id) => {
    const originalLength = parkings.length;
    parkings = parkings.filter(parking => parking.id !== id)
    return parkings.length < originalLength;
}
