import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaRss } from "react-icons/fa";
import styles from "./Footer.module.css";

const Footer = () => {
    const socialLinks = [
        { icon: <FaFacebookF />, href: "https://facebook.com" },
        { icon: <FaTwitter />, href: "https://twitter.com" },
        { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
        { icon: <FaYoutube />, href: "https://youtube.com" },
        { icon: <FaRss />, href: "#" },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.footer_container}>
                <div className={styles.footerLeft}>
                    <p className={styles.highlight}>
                        Ramakanta Panda
                    </p>
                </div>

                <div className={styles.footerRight}>
                    {socialLinks.map((social, index) => (
                        <a
                            key={index}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.socialIcon}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
