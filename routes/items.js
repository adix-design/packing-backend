const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET all items
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// ADD item
router.post("/", async (req, res) => {
  const { name, quantity } = req.body;

  let item = await Item.findOne({ name });

  if (item) {
    item.quantity += quantity;
    await item.save();
    res.json(item);
  } else {
    const newItem = new Item({ name, quantity });
    const saved = await newItem.save();
    res.json(saved);
  }
});;

// DELETE item
// ✅ CLEAR ALL (put this FIRST)
router.delete("/", async (req, res) => {
  await Item.deleteMany({});
  res.json({ message: "All items deleted" });
});

// ✅ DELETE ONE (put this AFTER)
router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
