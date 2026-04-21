
const mongoose = require("mongoose");

const listSchema = new mongoose.Schema({
  partyName: String,
  items: [
    {
      name: String,
      quantity: Number,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("List", listSchema);