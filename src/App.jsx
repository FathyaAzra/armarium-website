import { useState, useEffect } from "react";
import './App.css'
import {BrowserRouter, Routes, Route, NavLink} from "react-router-dom";

import Home from './Home.jsx'
import Members from './Members.jsx'
import ArtistDetail from "./ArtistDetail";
import Events from './Events.jsx'

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "system"
  );

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <>
        <section id="navbar">
          <div className="title">
            <h2>ARMARIUM</h2>
          </div>

          <nav className="navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/members">Members</NavLink>
            <NavLink to="/events">Events</NavLink>

            <button
              className="theme-toggle"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </nav>
        </section>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/members" element={<Members />} />
            <Route path="/events" element={<Events />} />
            <Route path="/artist/:id" element={<ArtistDetail />} />
          </Routes>
        </main>

        <section id="footer">
          <div id="social">
            <p>Contact us</p>
            <ul>
              <li>
                <a href="/" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#discord-icon"></use>
                  </svg>
                  Discord
                </a>
              </li>

              <li>
                <a href="https://x.com/LubangTupai" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#x-icon"></use>
                  </svg>
                  X.com
                </a>
              </li>

              <li>
                <a href="mailto:lubangtupai@gmail.com">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#bluesky-icon"></use>
                  </svg>
                  Email
                </a>
              </li>
            </ul>
          </div>
        </section>

      </>
    </BrowserRouter>
  )
}

export default App
