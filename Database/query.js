const Ajv = require("ajv");
const addFormats = require("ajv-formats");
const ajv = new Ajv();
addFormats(ajv);

class query {
  constructor(model) {
    this.model = model;
  }

  async schemaValidate(data) {
    const validate = ajv.compile(this.model);
    const valid = validate(data);
    if (!valid) {
      data.status = 400;
      const error = { errors: validate.errors };
      console.log(error);
      throw new Error(
        "Invalid create data: " + JSON.stringify(validate.errors)
      );
    } else return data;
  }
  async fetchOne(collection, filter, options = {}) {
    return await collection.findOne(filter, options);
  }
  async fetchMany(collection, filter, options = {}) {
    return await collection.find(filter, options).toArray();
  }
  async insertOne(collection, data, options) {
    return await collection.insertOne(data, options);
  }
  async updateOne(collection, filter, data, options = {}) {
    return await collection.updateOne(filter, data, options);
  }
  async deleteOne(collection, filter, options = {}) {
    return await collection.deleteOne(filter, options);
  }
  async insertMany(collection, data, options = {}) {
    return await collection.insertMany(data, options);
  }
}

module.exports = query;
