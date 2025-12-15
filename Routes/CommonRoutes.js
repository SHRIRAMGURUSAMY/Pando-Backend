const express = require("express");
const router = express.Router();

const transportRoutes = require("./transPorterRoutes");
const vehicleRoutes = require("./vechicleRoutes");
const shipmentRoutes = require("./ShipmentRoutes");

router.use("/v1/transport", transportRoutes);
router.use("/v1/vehicle", vehicleRoutes);
router.use("/v1/shipments", shipmentRoutes);
module.exports = router;
