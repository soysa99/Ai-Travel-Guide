// // src/components/Navbar.jsx

// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <div className="bg-blue-600 text-white p-4 flex gap-4">
//       <Link to="/">AI Travel Planner</Link>
//       <Link to="/saved">Saved Trips</Link>
//     </div>
//   );
// }



import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav style={{background:'#fff', padding:'12px 20px', boxShadow:'0 4px 10px rgba(2,6,23,0.04)'}}>
      <div style={{maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <div style={{width:40,height:40, borderRadius:8, background:'#1e90ff', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>TA</div>
          <div>
            <div style={{fontWeight:700}}>TravelAI</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Trip planner</div>
          </div>
        </div>
        <div style={{display:'flex', gap:12}}>
          <Link to="/" style={{textDecoration:'none', color:'#0f172a'}}>Home</Link>
          <Link to="/saved" style={{textDecoration:'none', color:'#0f172a'}}>Saved Trips</Link>
        </div>
      </div>
    </nav>
  );
}
