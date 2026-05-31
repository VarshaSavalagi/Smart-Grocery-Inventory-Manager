const mongoose = require("mongoose");

const grocerySchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  quantity: {
    type: Number,
    required: true
  },

  unit: {
    type: String,
    required: true
  },

  minStock: {
    type: Number,
    required: true
  },

  expiryDate: {
    type: Date
  }

}, {
  timestamps: true
});

module.exports = mongoose.model(
  "GroceryItem",
  grocerySchema
);