import { useTranslation } from "react-i18next";
import { useState } from "react";
import "./passwordGate.css";

const PROTECTION_ENABLED = import.meta.env.VITE_SITE_PROTECTION === "true";
const PASSWORD = import.meta.env.VITE_SITE_PASSWORD;

export default function PasswordGate({ children }) {
  const { t } = useTranslation();
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(() => {
    try { return sessionStorage.getItem("site-unlocked") === "true"; }
    catch { return false; }
  });

  if (!PROTECTION_ENABLED) {
    return children;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (PASSWORD && input === PASSWORD) {
      try { sessionStorage.setItem("site-unlocked", "true"); } catch { /* unlock this tab in memory */ }
      setUnlocked(true);
    } else {
      alert(t("gate.error"));
    }
  };

  if (unlocked) {
    return children;
  }

  return (
    <div className="password-overlay">
      <form className="password-box" onSubmit={handleSubmit}>
        <h1>KonserwacjaWRO</h1>
        <p>{t("gate.draft")}</p>

        <input
          type="password"
          placeholder={t("gate.password")}
          aria-label={t("gate.password")}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">{t("gate.enter")}</button>
      </form>
    </div>
  );
}
