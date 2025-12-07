const express = require("express");
const path = require("path");

const app = express();

// 1) Serve all static files (HTML, CSS, JS, images) from this folder
app.use(express.static(path.join(__dirname)));

// 2) When someone goes to "/", send index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// 3) Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server running on http://localhost:" + port);
});
