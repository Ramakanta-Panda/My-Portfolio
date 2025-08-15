import React, { useState } from 'react';
import styles from './Navbar.module.css';
import Navlink from '../../data.js';
import assets from '../../assets/assets.js';
import { MdLightMode, MdOutlineLightMode } from "react-icons/md";
import { CiSaveDown1, CiMenuFries } from "react-icons/ci";
import { TfiClose } from "react-icons/tfi";

const Navbar = ({ toggleTheme, theme }) => {
    const [open, setOpen] = useState(false);
    const togglemenu = () => { setOpen(!open) };

    return (
        <nav className={styles.navbar}>
            <div className={styles.nav_container}>

                {/* Left Logo */}
                <div className={styles.left_nav}>
                    <img src={assets.logo} alt="logo" />
                </div>

                {/* Middle Navigation */}
                <div className={`${styles.mid_nav} ${open ? styles.mob_nav : styles.web_nav}`}>
                    {Navlink.map((item, index) => (
                        <a
                            key={index}
                            href={item.path}
                            className={styles.nav_link}
                            onClick={() => setOpen(false)} // close menu after clicking
                        >
                            {item.title}
                        </a>
                    ))}
                </div>

                {/* Right Side */}
                <div className={styles.right_nav}>
                    <button onClick={toggleTheme} className={styles.themeToggle}>
                        {theme === 'dark' ? <MdLightMode /> : <MdOutlineLightMode />}
                    </button>
                    <a
                        className={styles.resume_btn}
                        href="/resume.pdf"
                        download="Ramakanta_Panda_Resume.pdf"
                    >
                        Resume <CiSaveDown1 className={styles.download_icon} />
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className={styles.mobile_menu} onClick={togglemenu}>
                    {open ? <TfiClose /> : <CiMenuFries />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
