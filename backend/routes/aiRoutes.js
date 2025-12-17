// routes/aiRoutes.js

// const router = require("express").Router();
// const { generatePlan } = require("../controllers/aiController");

// router.post("/", generatePlan);

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const { generatePlan } = require('../controllers/aiController');

// // Route: POST /api/ai/plan
// router.post('/plan', generatePlan);
// // Also accept at root for compatibility
// router.post('/', generatePlan);

// module.exports = router;

// routes/aiRoutes.js
const express = require("express");
const { generatePlan } = require("../controllers/aiController");

const router = express.Router();

// ✅ POST route for AI plan
router.post("/plan", generatePlan); // <--- endpoint is /api/ai/plan

module.exports = router;
