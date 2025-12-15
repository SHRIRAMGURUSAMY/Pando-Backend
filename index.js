const express = require("express");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");
const { MongoClient } = require("mongodb");
dotenv.config();
const { PORT, MongoDB_URL } = process.env;
const app = express();
app.use(express.json());
app.use(fileUpload());
app.use(cors());

const MongoConnection = async () => {
  const client = new MongoClient(MongoDB_URL);
  await client.connect();
  exports.client = client;
};

const start = async () => {
  await MongoConnection();
  const routes = require("./Routes/CommonRoutes");
  app.use("/api", routes);
  app.listen(PORT, () => {
    console.log("Succefullly Connected server", PORT);
  });
};

start();
