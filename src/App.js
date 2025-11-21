// App.js
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Homepage from "./Homepage";
import Register from "./Register";
import Login from "./Login";
import Card from "./Card";

function App() {
  return (
    <Router>
      <Routes>
        {/* Homepage first */}
        <Route path="/" element={<Homepage />} />

        {/* Auth pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* After successful login */}
        <Route path="/card" element={<Card />} />
      </Routes>
    </Router>
  );
}

export default App;
