// // const fetch = require("node-fetch");

// // async function generatePlan(req, res) {
// //   try {
// //     const {
// //       from,
// //       to,
// //       duration_days: duration,
// //       budget = 800000,
// //       transportation = "car",
// //       interests = ["sightseeing", "nature", "culture", "shopping"],
// //     } = req.body;

// //     if (!from || !to || !duration) {
// //       return res.status(400).json({
// //         error: "Missing required fields: from, to, duration_days",
// //       });
// //     }

// //     // -----------------------------
// //     // 1. BUILD PROMPT FOR AI
// //     // -----------------------------
// //     const prompt = `
// // You are an expert Sri Lanka travel planner.

// // Generate a ${duration}-day travel plan from ${from} to ${to}.

// // Rules:
// // 1. For each day, write activities as ONE WELL-WRITTEN PARAGRAPH describing morning, afternoon, evening, night.
// // 2. Include a "visitedPlaces" array for main attractions.
// // 3. Recommend 2–3 hotels that fit the given budget (LKR ${budget}).
// // 4. Recommend popular meals at the destination.
// // 5. Calculate estimated costs based on:
// //    - Vehicle type: ${transportation}
// //    - Duration: ${duration} days
// //    - Budget: LKR ${budget}
// //    - Include Fuel, Food, Accommodation, Miscellaneous, Total.

// // Return response STRICTLY in JSON format:

// // {
// //   "days": [
// //     {
// //       "day": 1,
// //       "description": "Paragraph describing the day's activities",
// //       "visitedPlaces": ["Place1", "Place2"],
// //       "recommendedHotels": [
// //         { "name": "Hotel Name", "pricePerNight": 0 }
// //       ],
// //       "recommendedMeals": ["Meal1", "Meal2"],
// //       "totalCost": 0
// //     }
// //   ],
// //   "costBreakdown": {
// //     "fuel": 0,
// //     "food": 0,
// //     "accommodation": 0,
// //     "miscellaneous": 0,
// //     "total": 0
// //   }
// // }

// // Do NOT add any text outside JSON.
// // `;

// //     let aiResponse;

// //     // -----------------------------
// //     // 2. CALL GROQ AI API
// //     // -----------------------------
// //     try {
// //       const response = await fetch(
// //         "https://api.groq.com/openai/v1/chat/completions",
// //         {
// //           method: "POST",
// //           headers: {
// //             "Content-Type": "application/json",
// //             Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
// //           },
// //           body: JSON.stringify({
// //             model: "llama-3.3-70b-versatile",
// //             messages: [{ role: "user", content: prompt }],
// //             temperature: 0.7,
// //           }),
// //         }
// //       );

// //       if (!response.ok) {
// //         const errorText = await response.text();
// //         throw new Error(`Groq API failed: ${errorText}`);
// //       }

// //       const data = await response.json();
// //       const aiText = data.choices?.[0]?.message?.content;

// //       if (!aiText) throw new Error("Empty AI response");

// //       // Clean JSON and parse
// //       const cleaned = aiText.replace(/```json/g, "").replace(/```/g, "").trim();
// //       aiResponse = JSON.parse(cleaned);
// //     } catch (aiErr) {
// //       console.warn("⚠️ AI failed, using fallback:", aiErr.message);

// //       // -----------------------------
// //       // 3. FALLBACK MOCK ITINERARY
// //       // -----------------------------
// //       // Calculate daily budget distribution
// //       const fuelPerDay = transportation === "car" ? 5000 : 3000;
// //       const foodPerDay = 1500;
// //       const miscPerDay = 1000;
// //       const remainingBudget = budget - (fuelPerDay + foodPerDay + miscPerDay) * duration;
// //       const accommodationPerDay = Math.floor(remainingBudget / duration);

// //       const daysArray = Array.from({ length: duration }, (_, i) => {
// //         const hotels = [
// //           { name: `Budget Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 0.8) },
// //           { name: `Standard Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay) },
// //         ];
// //         if (accommodationPerDay * 1.2 <= budget / duration) {
// //           hotels.push({ name: `Premium Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 1.2) });
// //         }

// //         return {
// //           day: i + 1,
// //           visitedPlaces: ["Temple of the Tooth", "Peradeniya Botanical Garden", "Kandy View Point"],
// //           description: `Day ${i + 1}: Travel from ${from} to ${to}, sightseeing in the morning, explore attractions in the afternoon, relax in the evening, dinner at a local restaurant.`,
// //           recommendedHotels: hotels,
// //           recommendedMeals: ["Lunch at local restaurant", "Dinner at hotel"],
// //           totalCost: fuelPerDay + foodPerDay + accommodationPerDay + miscPerDay,
// //         };
// //       });

// //       const estimatedTotalCost = daysArray.reduce((sum, d) => sum + d.totalCost, 0);

// //       aiResponse = {
// //         days: daysArray,
// //         costBreakdown: {
// //           fuel: fuelPerDay * duration,
// //           food: foodPerDay * duration,
// //           accommodation: accommodationPerDay * duration,
// //           miscellaneous: miscPerDay * duration,
// //           total: estimatedTotalCost,
// //         },
// //       };
// //     }

// //     // -----------------------------
// //     // 4. EXTRACT VISITED PLACES (optional enhancement)
// //     // -----------------------------
// //     aiResponse.days = aiResponse.days.map((day) => {
// //       if (!day.visitedPlaces || day.visitedPlaces.length === 0) {
// //         // simple heuristic: pick capitalized words in description
// //         const placeRegex = /\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\b/g;
// //         const visitedPlaces = Array.from(new Set((day.description.match(placeRegex) || []).slice(0, 5)));
// //         return { ...day, visitedPlaces };
// //       }
// //       return day;
// //     });

// //     // -----------------------------
// //     // 5. RETURN RESPONSE
// //     // -----------------------------
// //     return res.json(aiResponse);
// //   } catch (err) {
// //     console.error("❌ Server Error:", err);
// //     return res.status(500).json({
// //       error: "AI failed to generate itinerary",
// //       details: err.message,
// //     });
// //   }
// // }

// // module.exports = { generatePlan };



// const fetch = require("node-fetch");

// async function generatePlan(req, res) {
//   try {
//     const {
//       from,
//       to,
//       duration_days: duration,
//       budget = 800000,
//       transportation = "car",
//       interests = ["sightseeing", "nature", "culture", "shopping"],
//     } = req.body;

//     if (!from || !to || !duration) {
//       return res.status(400).json({
//         error: "Missing required fields: from, to, duration_days",
//       });
//     }

//     // -----------------------------
//     // 1. BUILD PROMPT FOR AI
//     // -----------------------------
//     const prompt = `
// You are an expert Sri Lanka travel planner.

// Generate a ${duration}-day travel plan from ${from} to ${to}.

// Rules:
// 1. For each day, write activities as ONE WELL-WRITTEN PARAGRAPH describing morning, afternoon, evening, night.
// 2. Include a "visitedPlaces" array for main attractions.
// 3. Recommend 2–3 hotels that fit the given budget (LKR ${budget}).
// 4. Provide useful tips for each day in a "tips" array instead of meals.
// 5. Calculate estimated costs based on:
//    - Vehicle type: ${transportation}
//    - Duration: ${duration} days
//    - Budget: LKR ${budget}
//    - Include Fuel, Accommodation, Miscellaneous, Total.

// Return response STRICTLY in JSON format:

// {
//   "days": [
//     {
//       "day": 1,
//       "description": "Paragraph describing the day's activities",
//       "visitedPlaces": ["Place1", "Place2"],
//       "recommendedHotels": [
//         { "name": "Hotel Name", "pricePerNight": 0 }
//       ],
//       "tips": ["Tip1", "Tip2"],
//       "totalCost": 0
//     }
//   ],
//   "costBreakdown": {
//     "fuel": 0,
//     "accommodation": 0,
//     "miscellaneous": 0,
//     "total": 0
//   }
// }

// Do NOT add any text outside JSON.
// `;

//     let aiResponse;

//     // -----------------------------
//     // 2. CALL GROQ AI API
//     // -----------------------------
//     try {
//       const response = await fetch(
//         "https://api.groq.com/openai/v1/chat/completions",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
//           },
//           body: JSON.stringify({
//             model: "llama-3.3-70b-versatile",
//             messages: [{ role: "user", content: prompt }],
//             temperature: 0.7,
//           }),
//         }
//       );

//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Groq API failed: ${errorText}`);
//       }

//       const data = await response.json();
//       const aiText = data.choices?.[0]?.message?.content;

//       if (!aiText) throw new Error("Empty AI response");

//       // Clean JSON and parse
//       const cleaned = aiText.replace(/```json/g, "").replace(/```/g, "").trim();
//       aiResponse = JSON.parse(cleaned);
//     } catch (aiErr) {
//       console.warn("⚠️ AI failed, using fallback:", aiErr.message);

//       // -----------------------------
//       // 3. FALLBACK MOCK ITINERARY WITH TIPS
//       // -----------------------------
//       const fuelPerDay = transportation === "car" ? 5000 : 3000;
//       const miscPerDay = 1000;
//       const remainingBudget = budget - (fuelPerDay + miscPerDay) * duration;
//       const accommodationPerDay = Math.floor(remainingBudget / duration);

//       const daysArray = Array.from({ length: duration }, (_, i) => {
//         const hotels = [
//           { name: `Budget Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 0.8) },
//           { name: `Standard Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay) },
//         ];
//         if (accommodationPerDay * 1.2 <= budget / duration) {
//           hotels.push({ name: `Premium Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 1.2) });
//         }

//         return {
//           day: i + 1,
//           visitedPlaces: ["Temple of the Tooth", "Peradeniya Botanical Garden", "Kandy View Point"],
//           description: `Day ${i + 1}: Travel from ${from} to ${to}, sightseeing in the morning, explore attractions in the afternoon, relax in the evening, visit local markets.`,
//           recommendedHotels: hotels,
//           tips: ["Carry water", "Wear comfortable shoes", "Follow local customs"],
//           totalCost: fuelPerDay + accommodationPerDay + miscPerDay,
//         };
//       });

//       const estimatedTotalCost = daysArray.reduce((sum, d) => sum + d.totalCost, 0);

//       aiResponse = {
//         days: daysArray,
//         costBreakdown: {
//           fuel: fuelPerDay * duration,
//           accommodation: accommodationPerDay * duration,
//           miscellaneous: miscPerDay * duration,
//           total: estimatedTotalCost,
//         },
//       };
//     }

//     // -----------------------------
//     // 4. ENSURE VISITED PLACES
//     // -----------------------------
//     aiResponse.days = aiResponse.days.map((day) => {
//       if (!day.visitedPlaces || day.visitedPlaces.length === 0) {
//         const placeRegex = /\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\b/g;
//         const visitedPlaces = Array.from(new Set((day.description.match(placeRegex) || []).slice(0, 5)));
//         return { ...day, visitedPlaces };
//       }
//       return day;
//     });

//     // -----------------------------
//     // 5. RETURN RESPONSE
//     // -----------------------------
//     return res.json(aiResponse);
//   } catch (err) {
//     console.error("❌ Server Error:", err);
//     return res.status(500).json({
//       error: "AI failed to generate itinerary",
//       details: err.message,
//     });
//   }
// }

// module.exports = { generatePlan };


const fetch = require("node-fetch");

async function generatePlan(req, res) {
  try {
    const {
      from,
      to,
      duration_days: duration,
      budget = 800000,
      transportation = "car",
      interests = ["sightseeing", "nature", "culture", "shopping"],
    } = req.body;

    if (!from || !to || !duration) {
      return res.status(400).json({
        error: "Missing required fields: from, to, duration_days",
      });
    }

    // -----------------------------
    // 1. BUILD PROMPT FOR AI
    // -----------------------------
    const prompt = `
You are an expert Sri Lanka travel planner.

Generate a ${duration}-day travel plan from ${from} to ${to}.

Rules:
1. For each day, write activities as ONE WELL-WRITTEN PARAGRAPH describing morning, afternoon, evening, night.
2. Include a "visitedPlaces" array for main attractions.
3. Recommend 2–3 hotels that fit the given budget (LKR ${budget}).
4. Provide useful tips for each day in a "tips" array instead of meals.
5. Calculate estimated costs based on:
   - Vehicle type: ${transportation}
   - Duration: ${duration} days
   - Budget: LKR ${budget}
   - Include Fuel, Food, Accommodation, Miscellaneous, Total.

Return response STRICTLY in JSON format:

{
  "days": [
    {
      "day": 1,
      "description": "Paragraph describing the day's activities",
      "visitedPlaces": ["Place1", "Place2"],
      "recommendedHotels": [
        { "name": "Hotel Name", "pricePerNight": 0 }
      ],
      "tips": ["Tip1", "Tip2"],
      "totalCost": 0
    }
  ],
  "costBreakdown": {
    "fuel": 0,
    "food": 0,
    "accommodation": 0,
    "miscellaneous": 0,
    "total": 0
  }
}

Do NOT add any text outside JSON.
`;

    let aiResponse;

    // -----------------------------
    // 2. CALL GROQ AI API
    // -----------------------------
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Groq API failed: ${errorText}`);
      }

      const data = await response.json();
      const aiText = data.choices?.[0]?.message?.content;

      if (!aiText) throw new Error("Empty AI response");

      // Clean JSON and parse
      const cleaned = aiText.replace(/```json/g, "").replace(/```/g, "").trim();
      aiResponse = JSON.parse(cleaned);
    } catch (aiErr) {
      console.warn("⚠️ AI failed, using fallback:", aiErr.message);

      // -----------------------------
      // 3. FALLBACK MOCK ITINERARY WITH FOOD
      // -----------------------------
      const fuelPerDay = transportation === "car" ? 5000 : 3000;
      const foodPerDay = 2000; // Fixed daily food cost
      const miscPerDay = 1000;

      // Remaining budget after fuel, food, misc
      const remainingBudget = budget - (fuelPerDay + foodPerDay + miscPerDay) * duration;
      const accommodationPerDay = Math.floor(remainingBudget / duration);

      const daysArray = Array.from({ length: duration }, (_, i) => {
        const hotels = [
          { name: `Budget Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 0.8) },
          { name: `Standard Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay) },
        ];
        if (accommodationPerDay * 1.2 <= budget / duration) {
          hotels.push({ name: `Premium Hotel ${i + 1}`, pricePerNight: Math.floor(accommodationPerDay * 1.2) });
        }

        return {
          day: i + 1,
          visitedPlaces: ["Temple of the Tooth", "Peradeniya Botanical Garden", "Kandy View Point"],
          description: `Day ${i + 1}: Travel from ${from} to ${to}, sightseeing in the morning, explore attractions in the afternoon, relax in the evening, visit local markets.`,
          recommendedHotels: hotels,
          tips: ["Carry water", "Wear comfortable shoes", "Follow local customs"],
          totalCost: fuelPerDay + foodPerDay + accommodationPerDay + miscPerDay,
        };
      });

      const estimatedTotalCost = daysArray.reduce((sum, d) => sum + d.totalCost, 0);

      aiResponse = {
        days: daysArray,
        costBreakdown: {
          fuel: fuelPerDay * duration,
          food: foodPerDay * duration, // added food
          accommodation: accommodationPerDay * duration,
          miscellaneous: miscPerDay * duration,
          total: estimatedTotalCost, // corrected total
        },
      };
    }

    // -----------------------------
    // 4. ENSURE VISITED PLACES
    // -----------------------------
    aiResponse.days = aiResponse.days.map((day) => {
      if (!day.visitedPlaces || day.visitedPlaces.length === 0) {
        const placeRegex = /\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\b/g;
        const visitedPlaces = Array.from(new Set((day.description.match(placeRegex) || []).slice(0, 5)));
        return { ...day, visitedPlaces };
      }
      return day;
    });

    // -----------------------------
    // 5. RETURN RESPONSE
    // -----------------------------
    return res.json(aiResponse);
  } catch (err) {
    console.error("❌ Server Error:", err);
    return res.status(500).json({
      error: "AI failed to generate itinerary",
      details: err.message,
    });
  }
}

module.exports = { generatePlan };
