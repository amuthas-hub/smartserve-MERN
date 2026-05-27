const express = require("express");
const router = express.Router();
const Provider = require("../models/providerModel");

router.get("/", async (req, res) => {
  const providers = await Provider.find();
  res.json(providers);
});

router.post("/", async (req, res) => {
  const provider = await Provider.create(req.body);
  res.json(provider);
});

router.delete("/:id", async (req, res) => {
  await Provider.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
});

module.exports = router;