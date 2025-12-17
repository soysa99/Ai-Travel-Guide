// // import React, { useState } from "react";

// // // const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
// // const API_URL = "http://localhost:5000";

// // export default function TripForm({ onResult, onLoadingChange, onError }) {
// //   const [form, setForm] = useState({
// //     from: "",
// //     to: "",
// //     duration_days: "",
// //     budget: "",
// //     transportation: "car",
// //     interests: "",
// //     include_estimated_cost: true,
// //   });
// //   const [loading, setLoading] = useState(false);

// //   const updateLoading = (isLoading) => {
// //     setLoading(isLoading);
// //     if (onLoadingChange) onLoadingChange(isLoading);
// //   };

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setForm((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const payload = {
// //       from: form.from.trim(),
// //       to: form.to.trim(),
// //       duration_days: form.duration_days ? Number(form.duration_days) : undefined,
// //       budget: form.budget ? Number(form.budget) : undefined,
// //       transportation: form.transportation,
// //       interests: form.interests
// //         ? form.interests.split(",").map((s) => s.trim()).filter(Boolean)
// //         : [],
// //       include_estimated_cost:
// //         form.include_estimated_cost === "true" || form.include_estimated_cost === true,
// //     };

// //     if (!payload.from || !payload.to || !payload.duration_days) {
// //       const errorMsg =
// //         "Please fill in all required fields: From, To, and Duration (days).";
// //       if (onError) onError(errorMsg);
// //       else alert(errorMsg);
// //       return;
// //     }

// //     try {
// //       updateLoading(true);

// //       const res = await fetch(`${API_URL}/api/ai/plan`, {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(payload),
// //       });

// //       if (!res.ok) {
// //         const errorData = await res
// //           .json()
// //           .catch(() => ({ error: `HTTP ${res.status}: ${res.statusText}` }));
// //         const errorMsg = errorData.error || errorData.message || `Server error: ${res.status}`;
// //         throw new Error(errorMsg);
// //       }

// //       const json = await res.json();

// //       if (onResult) onResult(json, payload);
// //     } catch (err) {
// //       console.error("Error generating plan:", err);
// //       const errorMessage =
// //         err.message || "Failed to generate plan. Please check your connection.";
// //       if (onError) onError(errorMessage);
// //       else alert(errorMessage);
// //     } finally {
// //       updateLoading(false);
// //     }
// //   };

// //   return (
// //     <form
// //       onSubmit={handleSubmit}
// //       className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/20 p-6 space-y-4"
// //     >
// //       <div>
// //         <h2 className="text-xl font-semibold text-slate-900">Plan your route</h2>
// //         <p className="text-slate-600 text-sm">
// //           Enter from/to, duration, budget, transport, and interests.
// //         </p>
// //       </div>

// //       <div className="grid gap-4 sm:grid-cols-2">
// //         <Input label="From" name="from" value={form.from} placeholder="e.g., Colombo" onChange={handleChange} />
// //         <Input label="To" name="to" value={form.to} placeholder="e.g., Kandy" onChange={handleChange} />
// //         <Input label="Duration (days)" name="duration_days" type="number" value={form.duration_days} placeholder="e.g., 3" onChange={handleChange} />
// //         <Input label="Budget" name="budget" type="number" value={form.budget} placeholder="e.g., 800000" onChange={handleChange} />

// //         <div>
// //           <label className="block text-sm font-medium text-slate-700 mb-1">Transportation</label>
// //           <select
// //             name="transportation"
// //             value={form.transportation}
// //             onChange={handleChange}
// //             className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
// //           >
// //             <option value="train">Train</option>
// //             <option value="bus">Bus</option>
// //             <option value="car">Car</option>
// //             <option value="van">Van</option>
// //             <option value="motorbike">Motorbike</option>
// //             <option value="other">Other (Rented Vehicle)</option>
// //           </select>
// //         </div>

// //         <Input label="Interests (comma separated)" name="interests" value={form.interests} placeholder="e.g., sightseeing, nature, culture, shopping" onChange={handleChange} />

// //         <div>
// //           <label className="block text-sm font-medium text-slate-700 mb-1">Include estimated cost?</label>
// //           <select
// //             name="include_estimated_cost"
// //             value={form.include_estimated_cost}
// //             onChange={handleChange}
// //             className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
// //           >
// //             <option value="true">Yes</option>
// //             <option value="false">No</option>
// //           </select>
// //         </div>
// //       </div>

// //       <button
// //         type="submit"
// //         disabled={loading}
// //         className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition disabled:opacity-60"
// //       >
// //         {loading ? "Generating..." : "Generate Plan"}
// //       </button>
// //     </form>
// //   );
// // }

// // function Input({ label, name, value, onChange, placeholder, type = "text" }) {
// //   return (
// //     <div>
// //       <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
// //       <input
// //         name={name}
// //         value={value}
// //         onChange={onChange}
// //         type={type}
// //         placeholder={placeholder}
// //         className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
// //       />
// //     </div>
// //   );
// // }


// import React, { useState } from "react";

// const API_URL = "http://localhost:5000"; // your backend URL

// export default function TripForm({ onResult, onLoadingChange, onError }) {
//   const [form, setForm] = useState({
//     from: "",
//     to: "",
//     duration_days: "",
//     budget: "",
//     transportation: "car",
//     interests: "",
//   });
//   const [loading, setLoading] = useState(false);

//   const updateLoading = (isLoading) => {
//     setLoading(isLoading);
//     if (onLoadingChange) onLoadingChange(isLoading);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       from: form.from.trim(),
//       to: form.to.trim(),
//       duration_days: form.duration_days ? Number(form.duration_days) : undefined,
//       budget: form.budget ? Number(form.budget) : 80000,
//       transportation: form.transportation,
//       interests: form.interests
//         ? form.interests.split(",").map((s) => s.trim()).filter(Boolean)
//         : ["sightseeing", "nature", "culture", "shopping"],
//     };

//     if (!payload.from || !payload.to || !payload.duration_days) {
//       const msg = "Please fill in all required fields: From, To, and Duration";
//       if (onError) onError(msg);
//       else alert(msg);
//       return;
//     }

//     try {
//       updateLoading(true);

//       const res = await fetch(`${API_URL}/api/ai/plan`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({ error: res.statusText }));
//         throw new Error(errData.error || `HTTP ${res.status}`);
//       }

//       const json = await res.json();
//       if (onResult) onResult(json, payload);
//     } catch (err) {
//       console.error("TripForm Error:", err);
//       if (onError) onError(err.message);
//       else alert(err.message);
//     } finally {
//       updateLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="rounded-2xl bg-white/80 p-6 shadow space-y-4">
//       <h2 className="text-xl font-semibold text-slate-900">Plan your route</h2>

//       <div className="grid gap-4 sm:grid-cols-2">
//         <Input label="From" name="from" value={form.from} placeholder="Colombo" onChange={handleChange} />
//         <Input label="To" name="to" value={form.to} placeholder="Galle" onChange={handleChange} />
//         <Input label="Duration (days)" name="duration_days" type="number" value={form.duration_days} onChange={handleChange} />
//         <Input label="Budget (LKR)" name="budget" type="number" value={form.budget} onChange={handleChange} />

//         <div>
//           <label className="block mb-1">Transportation</label>
//           <select name="transportation" value={form.transportation} onChange={handleChange} className="w-full px-3 py-2 border rounded">
//             <option value="car">Car</option>
//             <option value="train">Train</option>
//             <option value="bus">Bus</option>
//             <option value="van">Van</option>
//             <option value="motorbike">Motorbike</option>
//           </select>
//         </div>

//         <Input label="Interests (comma separated)" name="interests" value={form.interests} placeholder="sightseeing, culture, food" onChange={handleChange} />
//       </div>

//       <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700">
//         {loading ? "Generating..." : "Generate Plan"}
//       </button>
//     </form>
//   );
// }

// function Input({ label, name, value, onChange, placeholder, type = "text" }) {
//   return (
//     <div>
//       <label className="block mb-1">{label}</label>
//       <input
//         name={name}
//         value={value}
//         onChange={onChange}
//         type={type}
//         placeholder={placeholder}
//         className="w-full px-3 py-2 border rounded"
//       />
//     </div>
//   );
// }


import React, { useState } from "react";

const API_URL = "http://localhost:5000"; // your backend URL

export default function TripForm({ onResult, onLoadingChange, onError }) {
  const [form, setForm] = useState({
    from: "",
    to: "",
    duration_days: "",
    budget: "",
    transportation: "car",
    interests: "",
  });
  const [loading, setLoading] = useState(false);

  const updateLoading = (isLoading) => {
    setLoading(isLoading);
    if (onLoadingChange) onLoadingChange(isLoading);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      from: form.from.trim(),
      to: form.to.trim(),
      duration_days: form.duration_days ? Number(form.duration_days) : undefined,
      budget: form.budget ? Number(form.budget) : 80000,
      transportation: form.transportation,
      interests: form.interests
        ? form.interests.split(",").map((s) => s.trim()).filter(Boolean)
        : ["sightseeing", "nature", "culture", "shopping"],
    };

    if (!payload.from || !payload.to || !payload.duration_days) {
      const msg = "Please fill in all required fields: From, To, and Duration";
      if (onError) onError(msg);
      else alert(msg);
      return;
    }

    try {
      updateLoading(true);

      const res = await fetch(`${API_URL}/api/ai/plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(errData.error || `HTTP ${res.status}`);
      }

      const json = await res.json();
      if (onResult) onResult(json, payload);
    } catch (err) {
      console.error("TripForm Error:", err);
      if (onError) onError(err.message);
      else alert(err.message);
    } finally {
      updateLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white/80 p-6 shadow space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">Plan your route</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="From" name="from" value={form.from} placeholder="Colombo" onChange={handleChange} />
        <Input label="To" name="to" value={form.to} placeholder="Galle" onChange={handleChange} />
        <Input label="Duration (days)" name="duration_days" type="number" value={form.duration_days} onChange={handleChange} />
        <Input label="Budget (LKR)" name="budget" type="number" value={form.budget} onChange={handleChange} />

        <div>
          <label className="block mb-1">Transportation</label>
          <select name="transportation" value={form.transportation} onChange={handleChange} className="w-full px-3 py-2 border rounded">
            <option value="car">Car</option>
            <option value="train">Train</option>
            <option value="bus">Bus</option>
            <option value="van">Van</option>
            <option value="motorbike">Motorbike</option>
          </select>
        </div>

        <Input label="Interests (comma separated)" name="interests" value={form.interests} placeholder="sightseeing, culture, food" onChange={handleChange} />
      </div>

      <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700">
        {loading ? "Generating..." : "Generate Plan"}
      </button>
    </form>
  );
}

function Input({ label, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block mb-1">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className="w-full px-3 py-2 border rounded"
      />
    </div>
  );
}

