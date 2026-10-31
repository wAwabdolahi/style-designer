
import { useState } from "react";
import "../../General.css";
import "./NavBar.css";
import hangerIcon from "../../assets/hanger.png";
import lineIcon from "../../assets/line.png";
import searchIcon from "../../assets/search.png";
import profileIcon from "../../assets/user.png";
import homeIcon from "../../assets/home-active.png";
import trendIcon from "../../assets/fire-gray.png";
import sparkleIcon from "../../assets/sparkle.png";
import heartIcon from "../../assets/heart.png";
import infoIcon from "../../assets/info.png";

export function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const menuItems = [
        { label: "خانه", icon: "home", active: true },
        { label: "ترندها", icon: "trend" },
        { label: "ساخت استایل", icon: "hanger" },
        { label: "پیشنهاد هوشمند", icon: "sparkles" },
        { label: "مورد علاقه", icon: "heart" },
        { label: "درباره ما", icon: "info" },
    ];

    return (
        <>
            <header className="navbar-header bg-cream-light">
                {/* Mobile header */}
                <div className="mobile-navbar">
                    <button
                        type="button"
                        className="mobile-header-button"
                        aria-label="جستجو"
                    >
                        <img src={searchIcon} alt="" className="imgIcons" />
                    </button>

                    <p className="navbar-logo">MIROD</p>

                    <button
                        type="button"
                        className="mobile-header-button"
                        aria-label="باز کردن منو"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(true)}
                    >
                        <img src={lineIcon} alt="" className="imgIcons" />
                    </button>
                </div>

                {/* Desktop header — existing design */}
                <div className="desktop-navbar">
                    <div className="desktop-search-area">
                        <img
                            src={profileIcon}
                            alt="پروفایل"
                            className="imgIcons"
                        />

                        <div className="desktop-search-divider" />

                        <div className="desktop-search">
                            <img src={searchIcon} alt="" />
                            <input
                                type="text"
                                placeholder="...جستجوی برند ها، آیتم ها و استایل ها"
                            />
                        </div>
                    </div>

                    <div className="desktop-navigation">
                        <ul className="navbar-list">
                            <li className="desktop-active">خانه</li>
                            <li>ترندها</li>
                            <li>مردانه</li>
                            <li>زنانه</li>
                            <li>مورد علاقه</li>
                            <li>درباره ما</li>
                        </ul>

                        <p className="navbar-logo">MIROD</p>
                    </div>
                </div>
            </header>

            {/* Mobile overlay */}
            {menuOpen && (
                <div
                    className="mobile-menu-overlay"
                    onClick={closeMenu}
                />
            )}

            {/* Mobile drawer */}
            <aside
                id="mobile-navigation"
                className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >
                <div className="mobile-menu-header">
                    <button
                        type="button"
                        className="mobile-close-button"
                        aria-label="بستن منو"
                        onClick={closeMenu}
                    >
                        ×
                    </button>

                    <p className="navbar-logo">MIROD</p>
                </div>

                <nav className="mobile-menu-navigation" aria-label="منوی اصلی">
                    {menuItems.map((item) => (
                        <a
                            key={item.label}
                            href="#"
                            className={`mobile-menu-item ${item.active ? "mobile-menu-item-active" : ""
                                }`}
                            onClick={closeMenu}
                        >
                            <span>{item.label}</span>
                            <MenuIcon name={item.icon} />
                        </a>
                    ))}
                </nav>

                <div className="mobile-menu-divider" />

                <a
                    href="#"
                    className="mobile-menu-item mobile-login-item"
                    onClick={closeMenu}
                >
                    <span>ورود / ثبت نام</span>
                    <img src={profileIcon} alt="" />
                </a>
            </aside>
        </>
    );
}

function MenuIcon({ name }) {
    const icons = {
        home: homeIcon,
        trend: trendIcon,
        hanger: hangerIcon,
        sparkles: sparkleIcon,
        heart: heartIcon,
        info: infoIcon,
    };

    return (
        <img
            src={icons[name]}
            alt=""
            className="drawer-icon"
        />
    );
}
