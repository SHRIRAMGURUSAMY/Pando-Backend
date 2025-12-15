const transport = require("../Models/transport");
const { ObjectId } = require("mongodb");

const { client } = require("../index");
const db = client.db("testing");
const coll = db.collection("transports");

class TransportController {
  async getTransportData(req, res) {
    const result = await transport.fetchTransportData(coll);
    res.status(200).send({ data: result });
  }
  async createTransportData(req, res, next) {
    try {
      await transport.schemaValidate(req.body);
      const result = await transport.insertOne(coll, req.body);
      res.status(200).send({
        message: "Inserted Sccuessfully",
        data: result,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async updateTransportData(req, res) {
    try {
      await transport.schemaValidate(req.body);
      const result = await transport.updateOne(
        coll,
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
    } catch (err) {
      console.log("err", err);
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async deleteTransportData(req, res) {
    try {
      const result = await transport.deleteOne(coll, {
        _id: new ObjectId(req.params.id),
      });
      res.status(200).send({ message: "Deleted Successfully", data: result });
    } catch (err) {
      console.log(err);
    }
  }
}

module.exports = TransportController;
