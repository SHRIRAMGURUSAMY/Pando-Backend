const transportSchema = require("../Schema/transporterSchema");
const Database = require("../Database/query");
class transport extends Database {
  constructor() {
    super(transportSchema);
  }
  fetchTransportData(coll) {
    return this.fetchMany(coll);
  }
}

module.exports = new transport();
