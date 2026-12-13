import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../i18n/LanguageSwitcher";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../../data/navigation";
import logo from "../../../assets/kw-logo.svg";
import "./navbar.css";

export default function Navbar() {
  const location = useLocation();
  const { t } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const isChildActive = (path) => {
    const [pathname, hash = ""] = path.split("#");
    return (
      (pathname === location.pathname ||
        (pathname === "/journal/profile" && location.pathname === "/")) &&
      (hash ? `#${hash}` === location.hash : !location.hash)
    );
  };

  const isDropDownActive = (children) =>
    children.some((child) => isChildActive(child.path));

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label) => {
    setOpenDropdown((current) => (current === label ? null : label));
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="container navbar-header">
          <NavLink to="/" onClick={closeMenu}>
            <img src={logo} alt="KonserwacjaWRO" className="navbar-logo" />
          </NavLink>

          <LanguageSwitcher />
          <button
            type="button"
            className="menu-toggle"
            aria-label={t(menuOpen ? "menu.close" : "menu.open")}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        id="main-navigation"
        className={`navbar-bottom ${menuOpen ? "menu-open" : ""}`}
        aria-label={t("menu.main")}
      >
        <div className="container nav-inner">
          {navigation.map((item) =>
            item.children ? (
              <div
                className={`nav-item dropdown ${
                  openDropdown === item.id ? "dropdown-open" : ""
                }`}
                key={item.id}
              >
                <button
                  type="button"
                  className={`nav-link dropdown-toggle ${
                    isDropDownActive(item.children) ? "active" : ""
                  }`}
                  aria-expanded={openDropdown === item.id}
                  onClick={() => toggleDropdown(item.id)}
                >
                  {t(item.labelKey)}
                  <span className="dropdown-arrow">⌄</span>
                </button>

                <div className="dropdown-menu">
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className={`dropdown-link${isChildActive(child.path) ? " active" : ""}`}
                      aria-current={isChildActive(child.path) ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {t(child.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="nav-item" key={item.path}>
                <NavLink
                  to={item.path}
                  className={linkClass}
                  onClick={closeMenu}
                >
                  {t(item.labelKey)}
                </NavLink>
              </div>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}
