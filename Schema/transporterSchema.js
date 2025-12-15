const schema = {
  type: "object",
  properties: {
    transport_name: { type: "string" },
    gstID: { type: "number" },
    emailId: { type: "string" },
    address: {
      type: "object",
      properties: {
        street: { type: "string" },
        pincode: { type: "string" },
      },
    },
  },
  required: ["transport_name", "gstId"],
};

module.exports = schema;
