const vehicle = require("../Models/vehicle");
const { ObjectId } = require("mongodb");
const { client } = require("../index");
const db = client.db("testing");
const vehicleColl = db.collection("vehicles");

class vehicleController {
  async fetchVehicleData(req, res) {
    try {
      const result = await vehicle.fetchMany(vehicleColl);
      res.status(200).send({ data: result });
    } catch (e) {
      console.log(e);
    }
  }
  async createVehicleData(req, res) {
    try {
      await vehicle.schemaValidate(req.body);
      const result = await vehicle.insertOne(vehicleColl, req.body);
      res.status(200).send({ data: result, message: "Inserted Successfully" });
    } catch (e) {
      res.status(500).send({
        success: false,
        message: e.message,
      });
    }
  }
  async updateVehicleData(req, res) {
    try {
      await vehicle.schemaValidate(req.body);
      const result = await vehicle.updateOne(
        vehicleColl,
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
  async deleteVehicleData(req, res) {
    try {
      const result = await vehicle.deleteOne(vehicleColl, {
        _id: new ObjectId(req.params.id),
      });
      res.status(200).send({ message: "Deleted Successfully", data: result });
    } catch (err) {
      console.log(err);
    }
  }
}

module.exports = vehicleController;
