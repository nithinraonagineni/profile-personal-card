// Register.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  function handlePasswordChange(e) {
    setPassword(e.target.value);

    if (confirmPassword && e.target.value !== confirmPassword) {
      setPasswordError("Passwords do not match");
    } else {
      setPasswordError("");
    }
  }

  function handleConfirmPasswordChange(e) {
    setConfirmPassword(e.target.value);

    if (password && e.target.value !== password) {
      setPasswordError("Passwords do not match");
    } else {
      setPasswordError("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    setPasswordError("");
    setMessage("");

    // collect form data
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("http://localhost:5000/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        setMessage(text || "Registration failed");
        return;
      }

      setMessage("✅ Registered successfully! Redirecting to login...");
      // go to login page after success
      navigate("/login");
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong. Try again.");
    }
  }

  return (
    <div id="registrationContainer">
      <h1>Register Yourself Here</h1>

      <div id="registrationForm">
        <form onSubmit={handleSubmit}>
          {/* USERNAME */}
          <div className="form-group">
            <label htmlFor="fullname">User Name</label>
            <input
              type="text"
              name="fullname"
              id="fullname"
              placeholder="enter your username"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="enter your password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="form-group">
            <label htmlFor="conformpassword">Confirm Password</label>
            <input
              type="password"
              name="conformpassword"
              id="conformpassword"
              placeholder="confirm your password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              required
            />

            {passwordError && <p className="error-text">{passwordError}</p>}
          </div>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              name="email"
              id="email"
              placeholder="enter your email address"
              required
            />
          </div>

          {/* MOBILE NO */}
          <div className="form-group">
            <label htmlFor="phoneno">Mobile No</label>
            <input
              type="text"
              name="phoneno"
              id="phoneno"
              placeholder="enter your mobile no"
              required
            />
          </div>

          {/* GENDER */}
          <div className="form-group">
            <label>Gender</label>
            <div className="radio-group">
              <label className="radio-option">
                <input type="radio" name="gender" value="male" required /> Male
              </label>

              <label className="radio-option">
                <input type="radio" name="gender" value="female" /> Female
              </label>
            </div>
          </div>

          {/* DOB */}
          <div className="form-group">
            <label htmlFor="dob">Date of Birth</label>
            <input type="date" name="dob" id="dob" required />
          </div>

          {/* ADDRESS */}
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              name="address"
              id="address"
              placeholder="enter your address"
              rows="3"
              required
            ></textarea>
          </div>

          <button type="submit" id="submitRegister" className="submitRegister">
            Register
          </button>

          {message && (
            <p style={{ marginTop: "10px", fontSize: "16px" }}>{message}</p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Register;
