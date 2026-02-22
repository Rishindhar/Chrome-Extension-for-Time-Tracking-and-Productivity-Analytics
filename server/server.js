const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/productivity")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const TimeSchema = new mongoose.Schema({
  site: String,
  timeSpent: Number,
  category: String,
  date: { type: Date, default: Date.now }
});

const TimeModel = mongoose.model("TimeData", TimeSchema);

app.post("/save", async (req, res) => {
  const { site, timeSpent, category } = req.body;
  await TimeModel.create({ site, timeSpent, category });
  res.send("Saved");
});

app.get("/weekly-report", async (req, res) => {
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const data = await TimeModel.aggregate([
    { $match: { date: { $gte: oneWeekAgo } } },
    { $group: { _id: "$category", totalTime: { $sum: "$timeSpent" } } }
  ]);

  res.json(data);
});

app.listen(5000, () => console.log("Server running on port 5000"));
