const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use(
  cors({
    const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());

const allowedOrigins = [
  "https://faithful-hearts-c82158f6.base44.app",
  "https://faithful-hearts-copy-c82158f6.base44.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow browserless tools or same-origin requests with no Origin header
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  })
);

app.get("/", (req, res) => {
  res.send("FaithMatch backend is running");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/status", (req, res) => {
  res.json({ success: true, message: "API is working" });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
  })
);

app.get("/", (req, res) => {
  res.send("FaithfulHearts backend is running");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});