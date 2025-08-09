const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

const polls = {};

// Create a new poll
app.post("/api/poll", (req, res) => {
  const id = uuidv4();
  polls[id] = { id, ...req.body };
  res.json({ id });
});

// Get a poll by id
app.get("/api/poll/:id", (req, res) => {
  const poll = polls[req.params.id];
  if (!poll) return res.status(404).json({ error: "Poll not found" });
  res.json(poll);
});

// Update a poll
app.post("/api/poll/:id", (req, res) => {
  if (!polls[req.params.id]) return res.status(404).json({ error: "Poll not found" });
  polls[req.params.id] = { ...polls[req.params.id], ...req.body };
  res.json(polls[req.params.id]);
});

// Simple restaurants mock
app.get("/api/restaurants", (req, res) => {
  res.json({
    results: [
      {
        place_id: "1",
        name: "Tasty Place",
        rating: 4.5,
        vicinity: "123 Main St",
        geometry: { location: { lat: 37.7749, lng: -122.4194 } },
      },
      {
        place_id: "2",
        name: "Yummy Spot",
        rating: 4.0,
        vicinity: "456 Elm St",
        geometry: { location: { lat: 37.775, lng: -122.418 } },
      },
    ],
  });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Backend running on port ${port}`));

