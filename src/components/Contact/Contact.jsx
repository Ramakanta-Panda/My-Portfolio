import React, { useState } from "react";
import styles from "./Contact.module.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // "success" | "error"

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .send(
        "service_92m34y5",
        "template_zqa0s9i",
        formData,
        "vjVF9uGaEoBefz6uq"
      )
      .then(
        () => {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setStatus(""), 3000);
        },
        () => {
          setStatus("error");
        }
      );
  };

  return (
    <section className={styles.wrapper} id="contact">
      <h2 className={styles.title}>Get In Touch</h2>
      <p className={styles.subtitle}>
        Have a project in mind? Fill out the form and I’ll reply ASAP.
      </p>

      <form className={styles.formCard} onSubmit={sendEmail}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit" className={styles.sendBtn}>
          <FaPaperPlane className={styles.sendIcon} /> Send Message
        </button>
        {status === "success" && <p className={styles.successMsg}>✅ Message sent successfully!</p>}
        {status === "error" && <p className={styles.errorMsg}>❌ Failed to send message. Try again!</p>}
      </form>

      {/* Contact Info */}
      <div className={styles.infoRow}>
        <div className={styles.infoItem}>
          <FaEnvelope className={styles.icon} />
          <p>ramakantapanda09@gmail.com</p>
        </div>
        <div className={styles.infoItem}>
          <FaPhoneAlt className={styles.icon} />
          <p>+91 7008654224</p>
        </div>
        <div className={styles.infoItem}>
          <FaMapMarkerAlt className={styles.icon} />
          <p>Bhubaneswar, India</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
