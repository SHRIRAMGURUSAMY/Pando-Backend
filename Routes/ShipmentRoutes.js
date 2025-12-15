const express = require("express");
const router = express.Router();

const shipmentController = require("../Controllers/shipmentController");
const shipmentInstance = new shipmentController();

router.get("/fetch", shipmentInstance.shipmentsFetchData);
router.post("/create", shipmentInstance.createShipmentData);
router.put("/update/:id", shipmentInstance.updateShipmentData);
router.delete("/delete/:id", shipmentInstance.deleteShipmentData);
router.post("/file-upload/bulkData", shipmentInstance.bulkCreateShipmentData);

module.exports = router;
