import React from 'react';
import styles from './Hero.module.css';
import assets from '../../assets/assets.js';
import { FaGithub, FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { MdArrowRightAlt } from "react-icons/md";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/ramakanta-panda/",
    icon: <FaLinkedin />,
    color: "#0A66C2", // LinkedIn Blue
  },
  {
    href: "https://github.com/Ramakanta-Panda",
    icon: <FaGithub />,
    color: "#181717", // GitHub Black
  },
  {
    href: "https://twitter.com/your-username",
    icon: <FaTwitter />,
    color: "#1DA1F2", // Twitter Blue
  },
  {
    href: "https://facebook.com/your-username",
    icon: <FaFacebook />,
    color: "#1877F2", // Facebook Blue
  },
];

const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Background Logo */}
      <img src={assets.hero_img} alt="R Logo" className={styles.logo} />

      {/* Text Content */}
      <div className={styles.content}>
        <h1 className={styles.name}>Ramakanta Panda</h1>
        <p className={styles.subtitle}>Interactive Front-end React Developer</p>
        <button 
        className={styles.aboutBtn} 
        onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
        >
          Contact Me <MdArrowRightAlt />
        </button>
      </div>

      {/* Icon section */}
      <div className={styles.icon_sec}>
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className={styles.iconLink}
          style={{ color: social.color }}  // Dynamic color
        >
          <span className={styles.icon}>{social.icon}</span>
        </a>
      ))}
    </div>
    </section>
  );
};

export default Hero;
