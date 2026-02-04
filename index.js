const express = require("express");
const mongoose = require("mongoose");
const restaurantRouter = require("./routers/restaurantRouter");
const SERVER_PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

const DB_CONNECTION =
  "mongodb+srv://root:u7pN5ULlW9ECVxDC@comp3133.zktncae.mongodb.net/?appName=lab3";

mongoose
  .connect(DB_CONNECTION)
  .then((success) => {
    console.log("Success Mongodb connection");
  })
  .catch((err) => {
    console.log("Error Mongodb connection");
  });

app.use("/restaurants", restaurantRouter);

app.listen(SERVER_PORT, () => {
  console.log("Server is running...");
});
