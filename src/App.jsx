import './App.css'
import { useState } from "react";
import Home from './Home.jsx'
import Members from './Members.jsx'
import Events from './Events.jsx'

function App() {
const [activePage, setActivePage] = useState("Home");

  const pages = {
    Home: <Home />,
    Members: <Members />,
    Events: <Events />,
  };

  return (
    <>
      <section id="navbar">
        <div className="title">
          {/* logo */}
          <h2>ARMARIUM</h2>
        </div>

        <div className="navigation">
          <button onClick={() => setActivePage("Home")}>
            Home
          </button>

          <button onClick={() => setActivePage("Members")}>
            Members
          </button>

          <button onClick={() => setActivePage("Events")}>
            Events
          </button>
        </div>
      </section>

      <main>
        {pages[activePage]}
      </main>

      <section id="footer">
        <div id="social">
          <h2>ARMARIUM</h2>
          <p>Our Social Media</p>
          <ul>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/LubangTupai" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="mailto:lubangtupai@gmail.com" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Email
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

export default App
