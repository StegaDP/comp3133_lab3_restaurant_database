const express = require("express");
const restaurantsModel = require("../models/restaurantSchema");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const queryParams = req.query;

    const sorting = queryParams.sortBy?.toLowerCase() === "asc" ? 1 : -1;

    const restaurants = await restaurantsModel
      .find({})
      .sort({ restaurant_id: sorting });
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/cuisine/:cuisine", async (req, res) => {
  try {
    const { cuisine } = req.params;
    const restaurants = await restaurantsModel.find({ cuisine });
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/Delicatessen", async (req, res) => {
  try {
    const restaurants = await restaurantsModel
      .find({
        cuisine: "Delicatessen",
        city: { $ne: "Brooklyn" },
      })
      .select({ _id: 0, restaurant_id: 0 })
      .sort({ name: 1 });
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
