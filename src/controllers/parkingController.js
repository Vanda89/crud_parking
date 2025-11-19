const parkingService = require('../services/parkingService');

exports.getParkings = (req, res) => {
    const parkings = parkingService.getParkings();
    res.json(parkings);
};

exports.getParkingById = (req, res) => {
    const id = parseInt(req.params.id);
    const parking = parkingService.getParkingById(id);

    if (!parking) {
        return res.status(404).json({ error: 'Parking non trouvé' });
    }

    res.json(parking);
};

exports.createParking = (req, res) => {
    const parking = parkingService.createParking(req.body);
    res.status(201).json(parking);
};

exports.updateParking = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedParking = parkingService.updateParking(id, req.body);

    if (!updatedParking) {
        return res.status(404).json({ error: 'Parking non trouvé' });
    }

    res.json(updatedParking);
};

exports.deleteParking = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = parkingService.deleteParking(id);

    if (!deleted) {
        return res.status(404).json({ error: 'Parking non trouvé' });
    }

    res.json({ message: "Parking supprimé" });
};
