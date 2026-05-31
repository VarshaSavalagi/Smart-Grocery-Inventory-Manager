const express = require("express");

const router = express.Router();

const GroceryItem =
  require("../models/GroceryItem");


// GET ALL ITEMS
router.get("/", async (req, res) => {

  try {

    const items =
      await GroceryItem.find().sort({
        createdAt: -1
      });

    res.json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// ADD ITEM
router.post("/", async (req, res) => {

  try {

    const item = new GroceryItem(req.body);

    await item.save();

    res.status(201).json(item);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DELETE ITEM
router.delete("/:id", async (req, res) => {

  try {

    await GroceryItem.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Item Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DASHBOARD SUMMARY
router.get("/summary/dashboard", async (req, res) => {

  try {

    const items = await GroceryItem.find();

    const totalItems = items.length;

    const lowStockItems = items.filter(

      item => item.quantity <= item.minStock

    );

    const today = new Date();

    const next7Days = new Date();

    next7Days.setDate(today.getDate() + 7);

    const expiringItems = items.filter(item => {

      if (!item.expiryDate) return false;

      return new Date(item.expiryDate)
      <= next7Days;

    });

    res.json({

      totalItems,

      lowStock: lowStockItems.length,

      expiring: expiringItems.length,

      lowStockItems,

      expiringItems

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;