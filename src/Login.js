// Login.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // update on change
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // handle login submit using fetch
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json(); // backend should return JSON

      if (!data.success) {
        setMessage(`❌ ${data.message}`);
        return;
      }

      setMessage("✅ Login successful!");
      // go to card page after login success
      navigate("/card");
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong. Try again.");
    }
  }

  function goToRegister() {
    navigate("/register");
  }

  return (
    <div id="LoginPage">
      <h1>Login Here</h1>
      <div id="LoginContainer">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">User email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="enter your email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="enter your password"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit" id="submitLogin" className="submitRegister">
            Login
          </button>
          &ensp;
          {/* just navigate, don't submit */}
          <button
            type="button"
            id="goRegister"
            className="submitRegister"
            onClick={goToRegister}
          >
            Register
          </button>
        </form>

        {message && (
          <p style={{ marginTop: "10px", fontSize: "16px" }}>{message}</p>
        )}
      </div>
    </div>
  );
}

export default Login;
