const express = require("express");
const restaurantsModel = require("../models/restaurantsModel");
const router = express.Router();

router.get("/restaraunts", async (req, res) => {
  const restaurants = await restaurantsModel.find({});
  res.json(restaurants);
});

router.get("/restaurants/cuisine/:cuisine", async (req, res) => {
  const { cuisine } = req.params;
  const restaurants = await restaurantsModel.find({ cuisine });
  res.json(restaurants);
});

module.exports = router;
