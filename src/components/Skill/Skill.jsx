import React from 'react';
import styles from './Skill.module.css';
import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiExpress, SiNodedotjs, SiAdobecreativecloud } from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: <FaHtml5 color="#E34F26" /> },
  { name: 'CSS', icon: <FaCss3Alt color="#1572B6" /> },
  { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
  { name: 'Bootstrap', icon: <FaBootstrap color="#7952B3" /> },
  { name: 'React', icon: <FaReact color="#61DAFB" /> },
  { name: 'MongoDB', icon: <SiMongodb color="#47A248" /> },
  { name: 'Express', icon: <SiExpress color="#000000" /> },
  { name: 'Node.js', icon: <SiNodedotjs color="#339933" /> },
  { name: 'Figma', icon: <FaFigma color="#F24E1E" /> },
  { name: 'UX/UI', icon: <SiAdobecreativecloud color="#FF0000" /> },
];

const Skill = () => {
  const row = [...skills, ...skills]; // duplicated for smooth looping

  return (
    <section className={styles.wrapper} aria-label="Skills" id='skill'>
      <h2 className={styles.title}>Skills</h2>

      {/* First row - normal scroll */}
      <div className={`${styles.track} ${styles.trackNormal}`} role="list" aria-live="off">
        {row.map((s, i) => (
          <div className={styles.item} role="listitem" key={`row1-${s.name}-${i}`}>
            <span className={styles.icon}>{s.icon}</span>
            <span className={styles.label}>{s.name}</span>
          </div>
        ))}
      </div>

      {/* Second row - reverse scroll */}
      <div className={`${styles.track} ${styles.trackReverse}`} role="list" aria-live="off">
        {row.map((s, i) => (
          <div className={styles.item} role="listitem" key={`row2-${s.name}-${i}`}>
            <span className={styles.icon}>{s.icon}</span>
            <span className={styles.label}>{s.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;
