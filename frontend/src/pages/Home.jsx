// // // // // // src/pages/Home.jsx

// // // // // import { useState } from "react";
// // // // // import TripForm from "../components/TripForm";
// // // // // import OutputBox from "../components/OutputBox";

// // // // // export default function Home() {
// // // // //   const [output, setOutput] = useState("");
// // // // //   const [tripData, setTripData] = useState(null);

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
// // // // //       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
// // // // //         <div className="mb-8 text-center">
// // // // //           <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
// // // // //             AI Travel Planner
// // // // //           </h1>
// // // // //           <p className="mt-3 text-lg text-slate-600">
// // // // //             Plan your perfect trip with AI-powered itineraries
// // // // //           </p>
// // // // //         </div>
        
// // // // //         <div className="space-y-8">
// // // // //           <TripForm setOutput={setOutput} setTripData={setTripData} />
// // // // //           <OutputBox output={output} tripData={tripData} />
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import React, { useState } from "react";
// // // // import TripForm from "../components/TripForm";
// // // // import OutputBox from "../components/OutputBox";

// // // // export default function Home() {
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [planData, setPlanData] = useState(null);
// // // //   const [error, setError] = useState(null);

// // // //   const handleResult = (json, payload) => {
// // // //     console.log("✅ API RESPONSE:", json);

// // // //     setError(null);

// // // //     // 🔴 THIS IS THE FIX
// // // //     setPlanData({
// // // //       itinerary: json.itinerary,
// // // //       estimatedTotalCost: json.estimatedTotalCost,
// // // //       from: payload.from,
// // // //       to: payload.to,
// // // //       duration_days: payload.duration_days,
// // // //       transportation: payload.transportation,
// // // //       interests: payload.interests,
// // // //       budget: payload.budget,
// // // //     });
// // // //   };

// // // //   const handleLoadingChange = (isLoading) => {
// // // //     setLoading(isLoading);
// // // //   };

// // // //   const handleError = (err) => {
// // // //     setError(err);
// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
// // // //       <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
// // // //         <div className="mb-8 text-center">
// // // //           <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
// // // //             AI Travel Planner
// // // //           </h1>
// // // //           <p className="mt-3 text-lg text-slate-600">
// // // //             Generate a beautiful, structured travel plan with one click.
// // // //           </p>
// // // //         </div>

// // // //         <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
// // // //           <TripForm
// // // //             onResult={handleResult}
// // // //             onLoadingChange={handleLoadingChange}
// // // //             onError={handleError}
// // // //           />

// // // //           <div className="flex flex-col gap-4">
// // // //             {loading && (
// // // //               <div className="rounded-2xl bg-white/80 border shadow p-6 text-center">
// // // //                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
// // // //                 <p>Generating your travel plan...</p>
// // // //               </div>
// // // //             )}

// // // //             {error && (
// // // //               <div className="rounded-2xl bg-red-50 border border-red-200 p-6">
// // // //                 <p className="text-red-700 font-semibold">Error</p>
// // // //                 <p className="text-red-600 text-sm">{error}</p>
// // // //               </div>
// // // //             )}

// // // //             {!loading && !error && planData && (
// // // //               <OutputBox aiData={planData} />
// // // //             )}

// // // //             {!loading && !error && !planData && (
// // // //               <div className="rounded-2xl bg-white/80 border p-6 text-center text-slate-500">
// // // //                 Fill out the form and click “Generate Plan” to see your itinerary.
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }



// // // import React, { useState } from "react";
// // // import TripForm from "../components/TripForm";
// // // import OutputBox from "../components/OutputBox";

// // // export default function Home() {
// // //   const [loading, setLoading] = useState(false);
// // //   const [planData, setPlanData] = useState(null);
// // //   const [error, setError] = useState(null);

// // //   // Handle API response
// // //   const handleResult = (json, payload) => {
// // //     console.log("✅ API RESPONSE:", json);

// // //     setError(null);

// // //     // Normalize the data to match OutputBox structure
// // //     const normalizedData = {
// // //       itinerary: {
// // //         days: json.days || [],
// // //       },
// // //       costBreakdown: json.costBreakdown || {},
// // //       from: payload.from,
// // //       to: payload.to,
// // //       duration_days: payload.duration_days,
// // //       transportation: payload.transportation,
// // //       interests: payload.interests,
// // //       budget: payload.budget,
// // //     };

// // //     setPlanData(normalizedData);
// // //   };

// // //   const handleLoadingChange = (isLoading) => {
// // //     setLoading(isLoading);
// // //   };

// // //   const handleError = (err) => {
// // //     setError(err);
// // //     setLoading(false);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
// // //       <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
// // //         <div className="mb-8 text-center">
// // //           <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
// // //             AI Travel Planner
// // //           </h1>
// // //           <p className="mt-3 text-lg text-slate-600">
// // //             Generate a beautiful, structured travel plan with one click.
// // //           </p>
// // //         </div>

// // //         <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
// // //           <TripForm
// // //             onResult={handleResult}
// // //             onLoadingChange={handleLoadingChange}
// // //             onError={handleError}
// // //           />

// // //           <div className="flex flex-col gap-4">
// // //             {loading && (
// // //               <div className="rounded-2xl bg-white/80 border shadow p-6 text-center">
// // //                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
// // //                 <p>Generating your travel plan...</p>
// // //               </div>
// // //             )}

// // //             {error && (
// // //               <div className="rounded-2xl bg-red-50 border border-red-200 p-6">
// // //                 <p className="text-red-700 font-semibold">Error</p>
// // //                 <p className="text-red-600 text-sm">{error}</p>
// // //               </div>
// // //             )}

// // //             {!loading && !error && planData && (
// // //               <OutputBox aiData={planData} />
// // //             )}

// // //             {!loading && !error && !planData && (
// // //               <div className="rounded-2xl bg-white/80 border p-6 text-center text-slate-500">
// // //                 Fill out the form and click “Generate Plan” to see your itinerary.
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // import React, { useState } from "react";
// // // import TripForm from "../components/TripForm";
// // // import OutputBox from "../components/OutputBox";

// // // export default function Home() {
// // //   const [loading, setLoading] = useState(false);
// // //   const [planData, setPlanData] = useState(null);
// // //   const [error, setError] = useState(null);

// // //   const handleResult = (json, payload) => {
// // //     setError(null);

// // //     setPlanData({
// // //       days: json.days || [],
// // //       costBreakdown: json.costBreakdown || {},
// // //       from: payload.from,
// // //       to: payload.to,
// // //       duration_days: payload.duration_days,
// // //       transportation: payload.transportation,
// // //       interests: payload.interests,
// // //       budget: payload.budget,
// // //     });
// // //   };

// // //   const handleLoadingChange = (isLoading) => setLoading(isLoading);
// // //   const handleError = (err) => { setError(err); setLoading(false); };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
// // //       <div className="mx-auto max-w-6xl px-4 py-8">
// // //         <h1 className="text-4xl font-bold text-center mb-4">AI Travel Planner</h1>

// // //         <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
// // //           <TripForm onResult={handleResult} onLoadingChange={handleLoadingChange} onError={handleError} />

// // //           <div>
// // //             {loading && <p className="text-center">Generating your travel plan...</p>}
// // //             {error && <p className="text-red-600">{error}</p>}
// // //             {!loading && !error && planData && <OutputBox aiData={planData} />}
// // //             {!loading && !error && !planData && <p className="text-center text-gray-500">Fill the form and click Generate Plan</p>}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // import React, { useState } from "react";
// // import TripForm from "../components/TripForm";
// // import OutputBox from "../components/OutputBox";

// // export default function Home() {
// //   const [loading, setLoading] = useState(false);
// //   const [planData, setPlanData] = useState(null);
// //   const [error, setError] = useState(null);

// //   const handleResult = (json, payload) => {
// //     setError(null);

// //     setPlanData({
// //       days: json.days.map(day => ({
// //         day: day.day,
// //         visitedPlaces: day.visitedPlaces || [], // Add visited places here
// //         description: day.description,
// //         recommendedHotels: day.recommendedHotels || [],
// //         recommendedMeals: day.recommendedMeals || [],
// //       })),
// //       costBreakdown: json.costBreakdown || {},
// //     });
// //   };

// //   const handleLoadingChange = (isLoading) => setLoading(isLoading);
// //   const handleError = (err) => {
// //     setError(err);
// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
// //       <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
// //         <div className="mb-8 text-center">
// //           <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
// //             AI Travel Planner
// //           </h1>
// //           <p className="mt-3 text-lg text-slate-600">
// //             Generate a beautiful, structured travel plan with one click.
// //           </p>
// //         </div>

// //         <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
// //           <TripForm
// //             onResult={handleResult}
// //             onLoadingChange={handleLoadingChange}
// //             onError={handleError}
// //           />

// //           <div className="flex flex-col gap-4">
// //             {loading && (
// //               <div className="rounded-2xl bg-white/80 border shadow p-6 text-center">
// //                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
// //                 <p>Generating your travel plan...</p>
// //               </div>
// //             )}

// //             {error && (
// //               <div className="rounded-2xl bg-red-50 border border-red-200 p-6">
// //                 <p className="text-red-700 font-semibold">Error</p>
// //                 <p className="text-red-600 text-sm">{error}</p>
// //               </div>
// //             )}

// //             {!loading && !error && planData && (
// //               <OutputBox aiData={planData} />
// //             )}

// //             {!loading && !error && !planData && (
// //               <div className="rounded-2xl bg-white/80 border p-6 text-center text-slate-500">
// //                 Fill out the form and click “Generate Plan” to see your itinerary.
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState } from "react";
// import TripForm from "../components/TripForm";
// import OutputBox from "../components/OutputBox";

// export default function Home() {
//   const [loading, setLoading] = useState(false);
//   const [planData, setPlanData] = useState(null);
//   const [error, setError] = useState(null);

//   // Handle API response
//   const handleResult = (json, payload) => {
//     console.log("✅ API RESPONSE:", json);

//     setError(null);

//     // Normalize the data to match OutputBox structure
//     const normalizedData = {
//       itinerary: {
//         days: json.days || [],
//       },
//       costBreakdown: json.costBreakdown || {},
//       from: payload.from,
//       to: payload.to,
//       duration_days: payload.duration_days,
//       transportation: payload.transportation,
//       interests: payload.interests,
//       budget: payload.budget,
//     };

//     setPlanData(normalizedData);
//   };

//   const handleLoadingChange = (isLoading) => {
//     setLoading(isLoading);
//   };

//   const handleError = (err) => {
//     setError(err);
//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
//       <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
//         <div className="mb-8 text-center">
//           <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
//             AI Travel Planner
//           </h1>
//           <p className="mt-3 text-lg text-slate-600">
//             Generate a beautiful, structured travel plan with one click.
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
//           <TripForm
//             onResult={handleResult}
//             onLoadingChange={handleLoadingChange}
//             onError={handleError}
//           />

//           <div className="flex flex-col gap-4">
//             {loading && (
//               <div className="rounded-2xl bg-white/80 border shadow p-6 text-center">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
//                 <p>Generating your travel plan...</p>
//               </div>
//             )}

//             {error && (
//               <div className="rounded-2xl bg-red-50 border border-red-200 p-6">
//                 <p className="text-red-700 font-semibold">Error</p>
//                 <p className="text-red-600 text-sm">{error}</p>
//               </div>
//             )}

//             {!loading && !error && planData && (
//               <OutputBox aiData={planData} />
//             )}

//             {!loading && !error && !planData && (
//               <div className="rounded-2xl bg-white/80 border p-6 text-center text-slate-500">
//                 Fill out the form and click “Generate Plan” to see your itinerary.
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import TripForm from "../components/TripForm";
import OutputBox from "../components/OutputBox";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [planData, setPlanData] = useState(null);
  const [error, setError] = useState(null);

  const handleResult = (json, payload) => {
    setError(null);

    setPlanData({
      days: json.days || [],
      costBreakdown: json.costBreakdown || {},
      from: payload.from,
      to: payload.to,
      duration_days: payload.duration_days,
      transportation: payload.transportation,
      interests: payload.interests,
      budget: payload.budget,
    });
  };

  const handleLoadingChange = (isLoading) => setLoading(isLoading);
  const handleError = (err) => { setError(err); setLoading(false); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-4">AI Travel Planner</h1>

        <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
          <TripForm onResult={handleResult} onLoadingChange={handleLoadingChange} onError={handleError} />

          <div>
            {loading && <p className="text-center">Generating your travel plan...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && planData && <OutputBox aiData={planData} />}
            {!loading && !error && !planData && <p className="text-center text-gray-500">Fill the form and click Generate Plan</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
