// backend/routes/lists.js
const express = require("express");
const router = express.Router();
const List = require("../models/List");

router.post("/", async (req, res) => {
  const { partyName, items } = req.body;

  const newList = new List({ partyName, items });
  const saved = await newList.save();

  res.json(saved);
});

router.get("/", async (req, res) => {
  const lists = await List.find().sort({ createdAt: -1 });
  res.json(lists);
});
router.delete("/", async (req, res) => {
  await List.deleteMany({});
  res.json({ message: "All saved lists deleted" });
});

module.exports = router;