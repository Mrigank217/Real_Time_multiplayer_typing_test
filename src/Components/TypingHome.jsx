// import "../StyleSheets/TypingHome.css";

// import React from "react";

// const TypingHome = () => {
//   return (
//     <>
//       <div className="home-navbar-container">
//         <div className="home-navbar-left-container">
//           <a href="/">Typing Test</a>
//         </div>
//         <div className="home-navbar-right-container">
//           <p >Home</p>
//           <p>About</p>
//           <p>Contact Us</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TypingHome;

// TypingHome.jsx
// TypingHome.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../StyleSheets/TypingHome.css";

const TypingHome = () => (
  <div className="home-navbar-container">
    <div className="home-navbar-left-container">
      <Link to="/">Typing Test</Link>
    </div>
    <div className="home-navbar-right-container">
      <Link to="/about" className="text-red-500">About</Link>
      <Link to="/contact" className="text-blue-500"  >Contact Us</Link>
    </div>
  </div>
);

export default TypingHome;