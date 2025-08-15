import React from 'react';
import styles from './Service.module.css';
import { FaCode, FaMobileAlt, FaPencilRuler } from 'react-icons/fa';

const services = [
  {
    title: 'Web Development',
    description: 'Building responsive, fast, and modern websites using the latest technologies like React, Node.js, and more.',
    icon: <FaCode color="#4CAF50" />
  },
  {
    title: 'App Development',
    description: 'Creating smooth and feature-rich mobile applications for Android and iOS platforms with top-notch performance.',
    icon: <FaMobileAlt color="#2196F3" />
  },
  {
    title: 'UI/UX Designing',
    description: 'Designing intuitive, beautiful, and user-friendly interfaces that deliver a seamless digital experience.',
    icon: <FaPencilRuler color="#FF9800" />
  }
];

const Service = () => {
  return (
    <section className={styles.wrapper} id="services">
      <h2 className={styles.title}>My Services</h2>
      <div className={styles.cardContainer}>
        {services.map((service, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{service.icon}</div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
