// server.js
const express = require("express");
const dotenv = require("dotenv");
const { MongoClient, ObjectId } = require("mongodb");
const bodyParser = require("body-parser");
const cors = require("cors");

dotenv.config();

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "myDatabase";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

client.connect().then(() => console.log("MongoDB connected"));

// GET all passwords
app.get("/passwords", async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection("passwords");
    const passwords = await collection.find({}).toArray();
    res.json(passwords);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new password
app.post("/passwords", async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection("passwords");
    const result = await collection.insertOne(req.body);
    res.json(result); // returns insertedId
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update password by id
app.put("/passwords/:id", async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection("passwords");
    const id = req.params.id;
    const updated = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: req.body },
      { returnDocument: "after" }
    );
    res.json(updated.value);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE password by id
app.delete("/passwords/:id", async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection("passwords");
    const id = req.params.id;
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
