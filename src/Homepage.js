// Homepage.js
import { Link, useNavigate } from "react-router-dom";

function Homepage() {
  const navigate = useNavigate();

  function handleGetStarted() {
    navigate("/register"); // or "/login" if you prefer
  }

  return (
    <div id="hero-Homepage">
      {/* Header */}
      <header id="header">
        <div id="welcome">
          <h2>Welcome</h2>
        </div>

        <nav id="navigate">
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      {/* Main section */}
      <div id="datacontainer">
        <h1>Profile Card</h1>
        <h2>Wanna build your profile card?</h2>

        <button id="getStartedBtn" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Homepage;
