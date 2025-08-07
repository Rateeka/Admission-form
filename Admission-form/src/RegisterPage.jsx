import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    // Validate password length
    if (password.length > 8) {
      setError("Password must not be longer than 8 characters.");
      return;
    }

    // Compare passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(""); // Clear errors

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        setError(result.error || "Registration failed.");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Admission Registration Form</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>First Name*</label>
        <input
          type="text"
          name="firstname"
          placeholder="Enter First Name"
          required
        />

        <label>Last Name*</label>
        <input
          type="text"
          name="lastname"
          placeholder="Enter Last Name"
          required
        />

        <label>Father Name*</label>
        <input
          type="text"
          name="fathername"
          placeholder="Enter Father Name"
          required
        />

        <label>Date of Birth*</label>
        <input type="date" name="dob" required />

        <label>Email*</label>
        <input type="email" name="email" placeholder="Enter Email" required />

        <label>Contact Number*</label>
        <input
          type="text"
          name="contact"
          placeholder="Enter Phone Number"
          required
        />

        <label>Gender*</label>
        <div className="radio-group">
          <label>
            <input type="radio" name="gender" value="male" required /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="female" required /> Female
          </label>
          <label>
            <input type="radio" name="gender" value="other" required /> Other
          </label>
        </div>

        <label>NIC Number*</label>
        <input
          type="text"
          name="nic"
          placeholder="Enter NIC Number (xxxxx-xxxxxxx-x)"
          required
          pattern="\d{5}-\d{7}-\d{1}"
          title="NIC must be in format: 12345-1234567-1"
        />

        <label>Domicile*</label>
        <select name="domicile" required>
          <option value="">-- Select Domicile City --</option>
          <option value="lahore">Lahore</option>
          <option value="karachi">Karachi</option>
          <option value="islamabad">Islamabad</option>
          <option value="peshawar">Peshawar</option>
          <option value="quetta">Quetta</option>
        </select>

        <label>City*</label>
        <select name="city" required>
          <option value="">-- Select City --</option>
          <option value="lahore">Lahore</option>
          <option value="karachi">Karachi</option>
          <option value="islamabad">Islamabad</option>
        </select>

        <label>Province*</label>
        <select name="province" required>
          <option value="">-- Select Province --</option>
          <option value="punjab">Punjab</option>
          <option value="sindh">Sindh</option>
          <option value="kp">Khyber Pakhtunkhwa</option>
          <option value="balochistan">Balochistan</option>
        </select>

        <label>Country*</label>
        <select name="country" required>
          <option value="">-- Select Country --</option>
          <option value="pakistan">Pakistan</option>
          <option value="india">India</option>
          <option value="usa">USA</option>
          <option value="uk">UK</option>
        </select>

        <label>Upload Picture*</label>
        <input type="file" name="photo" accept="image/*" required />

        <label>Password*</label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          required
          maxLength={8}
        />

        <label>Confirm Password*</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          required
          maxLength={8}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" className="form-button">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
