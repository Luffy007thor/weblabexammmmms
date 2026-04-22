import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const Item = mongoose.model(
  "Item",
  new mongoose.Schema({ name: { type: String, required: true, trim: true } })
);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Simple MERN List API is running", itemsEndpoint: "/api/items" });
});

app.get("/api/items", async (req, res) => {
  res.json(await Item.find());
});

app.post("/api/items", async (req, res) => {
  res.status(201).json(await Item.create({ name: req.body.name }));
});

app.delete("/api/items/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
  .catch((error) => console.error("MongoDB connection failed:", error.message));
