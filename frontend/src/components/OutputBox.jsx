// // import React from "react";

// // export default function OutputBox({ aiData }) {
// //   if (!aiData || !aiData.days || aiData.days.length === 0) {
// //     return <div className="text-red-500">No data received from AI</div>;
// //   }

// //   const { days, costBreakdown } = aiData;

// //   return (
// //     <div className="space-y-6 p-4">
// //       <h2 className="text-2xl font-bold">Generated Itinerary</h2>

// //       {days.map((day, idx) => {
// //         // Extract highlights from description (simple example: take all proper nouns or first few activities)
// //         let highlights = [];
// //         if (day.description) {
// //           const sentences = day.description.split(".");
// //           // Take first two sentences as highlights (can adjust)
// //           highlights = sentences.slice(0, 2).map((s) => s.trim()).filter(Boolean);
// //         }

// //         return (
// //           <div key={idx} className="border rounded p-4 bg-white shadow">
// //             <h3 className="font-semibold text-lg">Day {day.day}</h3>

// //             {highlights.length > 0 && (
// //               <div className="mt-2 bg-yellow-50 p-2 rounded">
// //                 <strong>✨ Highlights:</strong>
// //                 <ul className="list-disc ml-6">
// //                   {highlights.map((h, i) => (
// //                     <li key={i}>{h}</li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             )}

// //             {day.description && (
// //               <p className="mt-2 text-gray-700">{day.description}</p>
// //             )}

// //             {day.recommendedHotels?.length > 0 && (
// //               <div className="mt-2">
// //                 <strong>🏨 Recommended Hotels:</strong>
// //                 <ul className="list-disc ml-6">
// //                   {day.recommendedHotels.map((h, i) => (
// //                     <li key={i}>{h.name} - LKR {h.pricePerNight}</li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             )}

// //             {day.recommendedMeals?.length > 0 && (
// //               <p className="mt-2"><strong>🍽 Recommended Meals:</strong> {day.recommendedMeals.join(", ")}</p>
// //             )}
// //           </div>
// //         );
// //       })}

// //       {costBreakdown && (
// //         <div className="mt-4 p-4 border rounded bg-gray-50">
// //           <h3 className="font-semibold text-lg">🧾 Estimated Cost Breakdown</h3>
// //           <p>Fuel: LKR {costBreakdown.fuel}</p>
// //           <p>Food: LKR {costBreakdown.food}</p>
// //           <p>Accommodation: LKR {costBreakdown.accommodation}</p>
// //           <p>Miscellaneous: LKR {costBreakdown.miscellaneous}</p>
// //           <p className="font-bold">Total: LKR {costBreakdown.total}</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// import React from "react";

// export default function OutputBox({ aiData }) {
//   if (!aiData || !aiData.days || aiData.days.length === 0) {
//     return <div className="text-red-500">No data received from AI</div>;
//   }

//   const { days, costBreakdown } = aiData;

//   return (
//     <div className="space-y-6 p-4">
//       <h2 className="text-2xl font-bold">Generated Itinerary</h2>

//       {days.map((day, idx) => (
//         <div key={idx} className="border rounded p-4 bg-white shadow">
//           <h3 className="font-semibold text-lg">Day {day.day}</h3>

//           {/* Visited Places with Highlight */}
//           {day.visitedPlaces?.length > 0 && (
//             <div className="mt-2 p-2 rounded bg-yellow-50">
//               <strong>✨ Visit Places:</strong>
//               <ul className="list-disc ml-6 mt-1">
//                 {day.visitedPlaces.map((place, i) => (
//                   <li key={i}>
//                     <span className="font-bold text-yellow-800">{place}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Paragraph Description */}
//           {day.description && (
//             <p className="mt-2 text-gray-700">{day.description}</p>
//           )}

//           {/* Hotels */}
//           {day.recommendedHotels?.length > 0 && (
//             <div className="mt-2">
//               <strong>🏨 Recommended Hotels:</strong>
//               <ul className="list-disc ml-6">
//                 {day.recommendedHotels.map((h, i) => (
//                   <li key={i}>{h.name} - LKR {h.pricePerNight}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Meals */}
//           {day.recommendedMeals?.length > 0 && (
//             <p className="mt-2">
//               <strong>🍽 Recommended Meals:</strong> {day.recommendedMeals.join(", ")}
//             </p>
//           )}
//         </div>
//       ))}

//       {/* Cost Breakdown */}
//       {costBreakdown && (
//         <div className="mt-4 p-4 border rounded bg-gray-50">
//           <h3 className="font-semibold text-lg">🧾 Estimated Cost Breakdown</h3>
//           <p>Fuel: LKR {costBreakdown.fuel}</p>
//           <p>Food: LKR {costBreakdown.food}</p>
//           <p>Accommodation: LKR {costBreakdown.accommodation}</p>
//           <p>Miscellaneous: LKR {costBreakdown.miscellaneous}</p>
//           <p className="font-bold">Total: LKR {costBreakdown.total}</p>
//         </div>
//       )}
//     </div>
//   );
// }


import React from "react";

export default function OutputBox({ aiData }) {
  if (!aiData || !aiData.days || aiData.days.length === 0) {
    return <div className="text-red-500">No data received from AI</div>;
  }

  const { days, costBreakdown } = aiData;

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-2xl font-bold">Generated Itinerary</h2>

      {days.map((day, idx) => (
        <div key={idx} className="border rounded p-4 bg-white shadow">
          <h3 className="font-semibold text-lg">Day {day.day}</h3>

          {/* Visited Places with Highlight */}
          {day.visitedPlaces?.length > 0 && (
            <div className="mt-2 p-2 rounded bg-yellow-50">
              <strong>✨ Visit Places:</strong>
              <ul className="list-disc ml-6 mt-1">
                {day.visitedPlaces.map((place, i) => (
                  <li key={i}>
                    <span className="font-bold text-yellow-800">{place}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Paragraph Description */}
          {day.description && (
            <p className="mt-2 text-gray-700">{day.description}</p>
          )}

          {/* Hotels */}
          {day.recommendedHotels?.length > 0 && (
            <div className="mt-2">
              <strong>🏨 Recommended Hotels:</strong>
              <ul className="list-disc ml-6">
                {day.recommendedHotels.map((h, i) => (
                  <li key={i}>{h.name} - LKR {h.pricePerNight}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tips & Notes */}
          {day.tips?.length > 0 && (
            <div className="mt-2 p-2 rounded bg-green-50">
              <strong>💡 Tips & Notes:</strong>
              <ul className="list-disc ml-6 mt-1">
                {day.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}

      {/* Cost Breakdown */}
      {costBreakdown && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <h3 className="font-semibold text-lg">🧾 Estimated Cost Breakdown</h3>
          <p>Fuel: LKR {costBreakdown.fuel}</p>
          <p>Food: LKR {costBreakdown.food}</p>
          <p>Accommodation: LKR {costBreakdown.accommodation}</p>
          <p>Miscellaneous: LKR {costBreakdown.miscellaneous}</p>
          <p className="font-bold">Total: LKR {costBreakdown.total}</p>
        </div>
      )}
    </div>
  );
}
