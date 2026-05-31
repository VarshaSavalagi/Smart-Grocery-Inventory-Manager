const express = require("express");

const router = express.Router();

const GroceryItem = require("../models/GroceryItem");

const authMiddleware = require("../middleware/authMiddleware");


// ADD ITEM
router.post("/", authMiddleware, async (req, res) => {

  try {

    const {
      itemName,
      category,
      quantity,
      unit,
      minStockLevel,
      expiryDate
    } = req.body;

    const newItem = new GroceryItem({
      user: req.user.id,
      itemName,
      category,
      quantity,
      unit,
      minStockLevel,
      expiryDate
    });

    await newItem.save();

    res.status(201).json(newItem);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// GET ALL ITEMS
router.get("/", authMiddleware, async (req, res) => {

  try {

    const items = await GroceryItem.find({
      user: req.user.id
    });

    res.json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// UPDATE ITEM
router.put("/:id", authMiddleware, async (req, res) => {

  try {

    const updatedItem = await GroceryItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedItem);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DELETE ITEM
router.delete("/:id", authMiddleware, async (req, res) => {

  try {

    await GroceryItem.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;