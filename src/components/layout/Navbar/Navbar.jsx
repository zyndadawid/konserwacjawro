import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../i18n/LanguageSwitcher";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../../data/navigation";
import logo from "../../../assets/kw-logo.svg";
import "./navbar.css";

export default function Navbar() {
  const headerRef = useRef(null);
  const location = useLocation();
  const { t } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onOutsideClick = (event) => {
      const header = headerRef.current;
      if (!header?.contains(event.target) || !event.target.closest(".dropdown")) setOpenDropdown(null);
      if (!header?.contains(event.target)) setMenuOpen(false);
    };
    const onEscape = (event) => {
      if (event.key !== "Escape") return;
      const dropdown = headerRef.current?.querySelector(".dropdown-open");
      if (dropdown) {
        if (dropdown.contains(document.activeElement)) dropdown.querySelector("button")?.focus();
        setOpenDropdown(null);
      } else {
        const toggle = headerRef.current?.querySelector('.menu-toggle[aria-expanded="true"]');
        if (toggle && headerRef.current.contains(document.activeElement)) toggle.focus();
        setMenuOpen(false);
      }
    };
    const onOutsideFocus = (event) => {
      if (event.target.matches(":focus-visible") && !headerRef.current?.querySelector(".dropdown-open")?.contains(event.target)) setOpenDropdown(null);
    };
    document.addEventListener("click", onOutsideClick);
    document.addEventListener("focusin", onOutsideFocus);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("click", onOutsideClick);
      document.removeEventListener("focusin", onOutsideFocus);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const desktopPointer = (event) => event.pointerType === "mouse" && window.matchMedia("(min-width: 891px)").matches;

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
    <header className="navbar" ref={headerRef}>
      <div className="navbar-top">
        <div className="container navbar-header">
          <NavLink to="/" onClick={closeMenu}>
            <img src={logo} alt="KonserwacjaWRO" className="navbar-logo" />
          </NavLink>

          <button
            type="button"
            className="menu-toggle"
            aria-label={t(menuOpen ? "menu.close" : "menu.open")}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => { setMenuOpen((prev) => !prev); setOpenDropdown(null); }}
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
          <div className="nav-links">
          {navigation.map((item) =>
            item.children ? (
              <div
                className={`nav-item dropdown ${
                  openDropdown === item.id ? "dropdown-open" : ""
                }`}
                key={item.id}
                onPointerEnter={(event) => { if (desktopPointer(event)) setOpenDropdown(item.id); }}
                onPointerLeave={(event) => { if (desktopPointer(event)) setOpenDropdown(null); }}
              >
                <button
                  type="button"
                  className={`nav-link dropdown-toggle ${
                    isDropDownActive(item.children) ? "active" : ""
                  }`}
                  aria-expanded={openDropdown === item.id}
                  aria-controls={`dropdown-${item.id}`}
                  onClick={(event) => {
                    if (event.detail > 0 && window.matchMedia("(min-width: 891px) and (hover: hover)").matches) setOpenDropdown(item.id);
                    else toggleDropdown(item.id);
                  }}
                >
                  {t(item.labelKey)}
                  <span className="dropdown-arrow">⌄</span>
                </button>

                <div className="dropdown-menu" id={`dropdown-${item.id}`}>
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
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
