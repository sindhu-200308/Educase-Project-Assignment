// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Welcome from './pages/Welcome';
// import Login from './pages/Login';
// import SignUp from './pages/SignUp';
// import AccountSettings from './pages/AccountSettings';
// import './index.css';


// function App() {
//   return (
//     <BrowserRouter>
//       <div className="app-frame">
//         <Routes>
//           <Route path="/" element={<Welcome />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<SignUp />} />
//           <Route path="/account" element={<AccountSettings />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AccountSettings from "./pages/AccountSettings";

import "./Layout.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="mobile-frame">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/account" element={<AccountSettings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;