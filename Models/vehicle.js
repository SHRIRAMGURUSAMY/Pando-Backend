const vehicleSchema = require("../Schema/vehicleSchema");
const Database = require("../Database/query");

class vehicle extends Database {
  constructor() {
    super(vehicleSchema);
  }
}

module.exports = new vehicle();
