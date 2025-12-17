// server.js

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// app.use("/api/plan", require("./routes/aiRoutes"));

// app.listen(5000, () => console.log("Server running on port 5000"));



//////////////////////////////////////////////////////////////////////////////////
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// app.use("/api/plan", require("./routes/aiRoutes"));

// app.listen(5000, () => console.log("Server running on port 5000"));

// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const aiRoutes = require('./routes/aiRoutes');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Primary mount
// app.use('/api/ai', aiRoutes);
// // Compatibility alias for older clients (Thunder Client expecting /api/plan)
// app.use('/api/plan', aiRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server listening on port ${PORT}`);
// });


// const express = require("express");
// const dotenv = require("dotenv");
// const aiRoutes = require("./routes/aiRoutes");

// dotenv.config();

// const app = express();

// app.use(express.json()); // 🔴 REQUIRED
// app.use("/api/ai", aiRoutes); // 🔴 REQUIRED

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

// server.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const aiRoutes = require("./routes/aiRoutes");

dotenv.config();

const app = express();

// Enable JSON body parsing
app.use(express.json());

// Enable CORS for frontend
app.use(
  cors({
    origin: "http://localhost:3000", // React frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// TEST ROUTE
app.post("/test", (req, res) => {
  res.json({ ok: true });
});

// AI ROUTES
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
