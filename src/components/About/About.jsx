import React from "react";
import styles from "./About.module.css";
import { MdArrowRightAlt } from "react-icons/md";
import assets from '../../assets/assets.js'; // keep your profile image here

const About = () => {
    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                {/* Left Side - Image */}
                <div className={styles.imageWrapper}>
                    <img
                        src={assets.profile}
                        alt="Ramakanta Panda"
                        className={styles.profileImage}
                    />
                </div>

                {/* Right Side - Content */}
                <div className={styles.content}>
                    <h2 className={styles.title}>About Me</h2>
                    <p className={styles.subtitle}>
                        I’m <span className={styles.highlight}>Ramakanta Panda</span>, a
                        passionate developer with expertise in building modern web apps,
                        mobile applications, and creating seamless user experiences.
                    </p>
                    <p className={styles.description}>
                        With a strong foundation in JavaScript, React, and UI/UX design, I
                        enjoy crafting responsive, scalable, and visually appealing digital
                        solutions. My goal is to bridge the gap between design and
                        technology, delivering projects that delight users.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
