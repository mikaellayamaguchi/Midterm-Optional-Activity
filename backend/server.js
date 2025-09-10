const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}))

const items = [
  { id: 1, name: "Mika Yamaguchi" },
  { id: 2, name: "Ainshley Velasquez" },
  { id: 3, name: "Josh Aguiluz" }
];

app.get("/", (req, res) => {
  res.send("Test");
});

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
