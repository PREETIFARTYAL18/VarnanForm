import React, { useState } from "react";
import axios from "axios";

const API_URL = "https://vernanbackend.ezlab.in/api/contact-us/";

const initialState = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState(initialState);
  const [responseMsg, setResponseMsg] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setResponseMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await axios.post(API_URL, formData);
      if (res.status === 200 || res.status === 201) {
  setResponseMsg("Form Submitted ");
  setFormData(initialState);
} else {
  setResponseMsg(`Unexpected response (${res.status}). Please try again.`);
}

    } catch (error) {
      setResponseMsg("Submission failed. Please try again.");
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="row">
        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
      </div>

      <div className="input-group">
        <label>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter your phone"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <p className="error">{errors.phone}</p>}
      </div>

      <div className="input-group">
        <label>Message</label>
        <textarea
          name="message"
          rows="5"
          placeholder="Write your message"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <p className="error">{errors.message}</p>}
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>

      <input
        type="text"
        readOnly
        value={responseMsg}
        className="response"
        placeholder="Status will appear here"
      />
    </form>
  );
}
