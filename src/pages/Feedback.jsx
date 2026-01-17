import React, { useState } from "react";
import emailjs from "emailjs-com";
import "../styles/feedback.css";

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mood: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare data for EmailJS
    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: `Mood: ${formData.mood}\n\n${formData.message}`,
      title: "User Feedback",  
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(
        "service_jkilipn",   //  service ID
        "template_w1d65bz",  //  template ID
        templateParams,
        "P5ZYXwPHcysIlbyfi"    // public key
      )
      .then(
        (result) => {
          alert("🎉 Thank you! Your feedback has been sent successfully.");
          setFormData({ name: "", email: "", mood: "", message: "" });
        },
        (error) => {
          alert("❌ Failed to send. Please try again.");
          console.error(error.text);
        }
      );
  };

  return (
    <div className="feedback-container">
      <h1 className="feedback-title">📝 Share Your Vibe</h1>

      <form onSubmit={handleSubmit} className="feedback-form" autoComplete="off">
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={formData.name}
            onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email}
            onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Your Mood</label>
          <select name="mood" value={formData.mood}
            onChange={handleChange} required>
            <option value="">🎧 Select Mood</option>
            <option value="Happy">😊 Happy</option>
            <option value="Sad">😢 Sad</option>
            <option value="Romantic">❤️ Romantic</option>
            <option value="Energetic">⚡ Energetic</option>
            <option value="Calm">🌿 Calm</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea name="message" rows="4"
            value={formData.message} onChange={handleChange} required />
        </div>

        <button type="submit" className="feedback-button">
          🚀 Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;
