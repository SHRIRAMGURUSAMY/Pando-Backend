const express = require("express");
const router = express.Router();

const TransportController = require("../Controllers/transportController");
const transportControllerInstance = new TransportController();

router.get("/fetch", transportControllerInstance.getTransportData);
router.post("/create", transportControllerInstance.createTransportData);
router.put("/update/:id", transportControllerInstance.updateTransportData);
router.delete("/delete/:id", transportControllerInstance.deleteTransportData);

module.exports = router;
