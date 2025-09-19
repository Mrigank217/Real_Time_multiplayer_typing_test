// import "./App.css";

// import { BrowserRouter, Route, Routes } from "react-router-dom";

// import MultiPlayerHeader from "./Components/MultiPlayerHeader";
// import Test from "./Components/Test";
// import TypingHome from "./Components/TypingHome";
// import Home from "./Components/Home";
// import About from "./Components/AboutUs";
// import Contact from "./Components/Contactcs";

// function App() {
//   return (
//     <>
//       {/* <Test/> */}

//       <BrowserRouter>
//         <TypingHome />
//         <Routes>
//           <Route index element={<MultiPlayerHeader />} />
//           <Route
//             path="/fast_fingers/:id"
//             element={
//               <>
//                 <Test />
//               </>
//             }
//           />
//         </Routes>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;
// App.jsx
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TypingHome         from "./Components/TypingHome";
import About              from "./Components/AboutUs";
import Contact            from "./Components/Contactus";
import MultiPlayerHeader  from "./Components/MultiPlayerHeader";
import Test               from "./Components/Test";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root now shows TypingHome and MultiPlayerHeader */}
        <Route index element={
          <>
            <TypingHome />
            <MultiPlayerHeader />
          </>
        } />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        {/* Your existing game routes */}
        <Route path="fast_fingers/:id" element={<Test />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;