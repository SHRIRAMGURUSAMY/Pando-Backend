const shipment = require("../Models/shipment");
const { ObjectId } = require("mongodb");
const { client } = require("../index");
const db = client.db("testing");
const shipmentsColl = db.collection("shipments");
class shipmentController {
  async shipmentsFetchData(req, res) {
    try {
      const result = await shipment.fetchMany(shipmentsColl);
      res.status(200).send({ data: result });
    } catch (e) {
      console.log(e);
    }
  }
  async createShipmentData(req, res) {
    try {
      await shipment.schemaValidate(req.body);
      const result = await shipment.insertOne(shipmentsColl, req.body);
      res.status(200).send({
        data: result,
        message: "Created Successfully",
      });
    } catch (e) {
      res.status(500).send({
        message: e.message,
        success: false,
      });
    }
  }
  async updateShipmentData(req, res) {
    try {
      await shipment.schemaValidate(req.body);
      const result = await shipment.updateOne(
        shipmentsColl,
        {
          _id: new ObjectId(req.params.id),
        },
        {
          $set: req.body,
        },
        {
          returnDocument: "after",
        }
      );
      res.status(200).send({ message: "Updated Successfully", data: result });
    } catch (e) {
      res.status(500).send({
        success: false,
        message: e.message,
      });
    }
  }
  async deleteShipmentData(req, res) {
    try {
      const result = await shipment.deleteOne(shipmentsColl, {
        _id: new ObjectId(req.params.id),
      });
      res.status(200).send({ message: "Deleted Successfully", data: result });
    } catch (err) {
      console.log(err);
    }
  }

  async bulkCreateShipmentData(req, res) {
    try {
      const shipmentData = await shipment.shipmentFileProcessing(req.files);
      const result = await shipment.insertShipmentBulkData(
        shipmentData,
        shipmentsColl
      );
      res
        .status(200)
        .send({ data: result, message: "Bulk data inserted Successfully" });
    } catch (e) {
      res.status(500).send({ message: e.message, success: false });
    }
  }
}
module.exports = shipmentController;
