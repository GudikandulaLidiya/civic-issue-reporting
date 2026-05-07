const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/complaints", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Pothole on MG Road",
      location: "Bengaluru",
      date: "20 May 2024",
      status: "In Progress",
      image:
        "https://images.unsplash.com/photo-1581091215367-59ab6dcef10d?q=80&w=400",
    },
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});