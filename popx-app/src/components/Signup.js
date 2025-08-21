import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    navigate("/account");
  };

  return (
    <div className="container">
      <h2>Create your PopX account</h2>
      <input name="fullName" placeholder="Full Name*" onChange={handleChange} />
      <input name="phone" placeholder="Phone number*" onChange={handleChange} />
      <input name="email" placeholder="Email address*" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password*" onChange={handleChange} />
      <input name="company" placeholder="Company name" onChange={handleChange} />
      <div className="radio-group">
        <label>Are you an Agency?</label>
        <input type="radio" name="agency" value="Yes" defaultChecked onChange={handleChange}/> Yes
        <input type="radio" name="agency" value="No" onChange={handleChange}/> No
      </div>
      <button className="btn primary" onClick={handleSignup}>
        Create Account
      </button>
    </div>
  );
}
