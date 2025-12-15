const shipmentSchema = require("../Schema/shipmentSchema");
const Database = require("../Database/query");
const excelJs = require("exceljs");

class shipment extends Database {
  constructor() {
    super(shipmentSchema);
  }

  async shipmentFileProcessing(file) {
    const workbook = new excelJs.Workbook();
    await workbook.xlsx.load(file.uploadData.data);
    const worksheet = workbook.getWorksheet(1);
    const jsonData = [];
    const headers = [];
    worksheet.getRow(1).eachCell((cell, colNumber) => {
      headers[colNumber] = cell.text;
    });
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return;

      const rowObject = {};
      row.eachCell((cell, colNumber) => {
        rowObject[headers[colNumber]] = cell.value;
      });
      jsonData.push(rowObject);
    });

    return jsonData;
  }

  async insertShipmentBulkData(data, collection) {
    try {
      for (const json of data) {
        await this.schemaValidate(json);
      }
      const result = await this.insertMany(collection, data, { ordered: true });
      return result;
    } catch (e) {
      return e;
    }
  }
}
module.exports = new shipment();
