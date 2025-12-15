const schema = {
  type: "object",
  properties: {
    serialNumber: { type: "number" },
    source: { type: "string" },
    destination: { type: "string" },
    productCode: { type: "string" },
    weight: { type: "number" },
    uoi: { type: "number" },
    quantity: { type: "number" },
    orderNumber: { type: "number" },
    shipmentID: { type: "string" },
  },
};
module.exports = schema;
