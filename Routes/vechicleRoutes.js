const express = require("express");
const router = express.Router();

const vehicleController = require("../Controllers/vehicleController");
const vehicleInstance = new vehicleController(vehicleController);

router.get("/fetch", vehicleInstance.fetchVehicleData);
router.post("/create", vehicleInstance.createVehicleData);
router.put("/update/:id", vehicleInstance.updateVehicleData);
router.delete("/delete/:id", vehicleInstance.deleteVehicleData);

module.exports = router;
