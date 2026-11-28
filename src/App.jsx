import { useEffect, useRef, useState } from "react";
import Explore from "./pages/Explore.jsx";
import Home from "./pages/Home.jsx";
import Preview from "./pages/Preview.jsx";
import Learn from "./pages/Learn.jsx";
import Resources from "./pages/Resources.jsx";
import SignIn from "./pages/SignIn.jsx";
import Study from "./pages/Study.jsx";
import Wallet from "./pages/Wallet.jsx";

const TABS = [["home", "Home"], ["explore", "Explore"], ["resources", "Resources"], ["learn", "Hire"], ["study", "Study"], ["wallet", "Wallet"]];

function ThemeToggle({ theme, onToggle }) {
  const darkMode = theme === "dark";
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={darkMode}
      title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
    >
      {darkMode ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.2 15.8A8.6 8.6 0 0 1 8.2 3.8 8.5 8.5 0 1 0 20.2 15.8Z" />
        </svg>
      )}
    </button>
  );
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [screen, setScreen] = useState("preview");
  const [authMode, setAuthMode] = useState("signin");
  const [demoMode, setDemoMode] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("paystud-theme") === "dark" ? "dark" : "light");
  const [wallet, setWallet] = useState({ bal: 500, esc: 0, hist: [] });
  const [compactHeader, setCompactHeader] = useState(false);
  const previousScroll = useRef(0);
  const pages = { home: Home, explore: Explore, resources: Resources, learn: Learn, study: Study, wallet: Wallet };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("paystud-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (screen !== "app") {
      setCompactHeader(false);
      return undefined;
    }

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll < 80) {
        setCompactHeader(false);
      } else if (currentScroll < previousScroll.current) {
        setCompactHeader(true);
      } else if (currentScroll > previousScroll.current) {
        setCompactHeader(false);
      }
      previousScroll.current = currentScroll;
    };

    previousScroll.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [screen]);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setScreen("signin");
    window.scrollTo(0, 0);
  };

  const enterDemo = () => {
    setDemoMode(true);
    setTab("home");
    setScreen("app");
    window.scrollTo(0, 0);
  };

  const exitDemo = () => {
    setDemoMode(false);
    setScreen("preview");
    setTab("home");
    window.scrollTo(0, 0);
  };

  const toggleTheme = () => setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light");

  if (screen !== "app") {
    return (
      <div className="public-shell">
        <header className="public-header">
          <div className="public-header-inner">
            <button className="brand public-brand" onClick={() => { setScreen("preview"); window.scrollTo(0, 0); }}>
              <span className="brand-mark" aria-hidden="true">P</span>
              <span>PayStud</span>
            </button>
            {screen === "preview" && (
              <nav className="public-nav" aria-label="Public navigation">
                <a href="#features">What you can do</a>
                <a href="#how-it-works">How it works</a>
              </nav>
            )}
            <div className="public-actions">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
              <button className="public-signin" onClick={() => openAuth("signin")}>Sign in</button>
              <button className="public-join" onClick={() => openAuth("register")}>Get started</button>
            </div>
          </div>
        </header>
        <main className="public-main">
          {screen === "preview" ? (
            <Preview onGetStarted={() => openAuth("register")} onSignIn={() => openAuth("signin")} />
          ) : (
            <SignIn
              initialMode={authMode}
              onBackToPreview={() => { setScreen("preview"); window.scrollTo(0, 0); }}
              onEnterDemo={enterDemo}
            />
          )}
        </main>
      </div>
    );
  }

  return (
    <>
      <header className={`app-header${compactHeader ? " is-compact" : ""}`}>
        <div className="app-header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">P</span>
            <span>PayStud</span>
          </div>
          <nav className="app-nav" aria-label="Main navigation">
            {TABS.map(([key, label]) => (
              <button key={key} className={tab === key ? "active" : ""} onClick={() => { setTab(key); window.scrollTo(0, 0); }}>
                {label}
              </button>
            ))}
          </nav>
          <div className="app-header-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            {demoMode && <span className="demo-label">DEMO</span>}
            <button className="header-signout" onClick={exitDemo}>Exit demo</button>
            <button className="header-cta" onClick={() => { setTab("learn"); window.scrollTo(0, 0); }}>
              <span aria-hidden="true">+</span> Hire a tutor
            </button>
            <span className="profile-chip">
              <span className="profile-avatar">A</span>
              <span className="profile-details">
                <span className="profile-name">Ada</span>
                <small className="profile-balance">{wallet.bal} $PSTUD</small>
              </span>
            </span>
          </div>
        </div>
      </header>
      <main id="app" className={tab === "home" ? "home-layout" : "page-layout"}>
        {/* every page stays mounted so a half-finished request or deck is not lost when switching tabs */}
        {TABS.map(([key]) => {
          const Page = pages[key];
          return <section key={key} className={key === "home" ? "home-page" : ""} hidden={tab !== key}><Page wallet={wallet} setWallet={setWallet} setTab={setTab} /></section>;
        })}
      </main>
    </>
  );
}
