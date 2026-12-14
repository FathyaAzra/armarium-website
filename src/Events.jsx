function Events() {
  return (
    <>
      <section id="home-page">
        <h1>Events</h1>
        <section id="spacer"></section>
        <div className="ongoing-section">
            <h2>On-going/Upcoming Events</h2>
            <p>Events/Activities ARMARIUM joined in/will join</p>
            <div className="event-cards">
              <ul>
                  <li className="card">
                    {/* gambar */}
                    <h3>Comic Frontier 25</h3>
                    <p>Table No. : </p>
                    <a href="/" target="_blank">
                      Detail/Catalogue
                    </a>
                  </li>
                </ul>
            </div>
        </div>
        <section id="spacer"></section>
        <div className="past-section">
            <h2>Past Events</h2>
            <p>Archive of ARMARIUM/Lubang Tupai Events/Activities</p>
            <div className="event-cards">
                <ul>
                  <li className="card">
                    {/* gambar */}
                    <h3>Creatopia 2023</h3>
                    <p>Table No. : </p>
                    <a href="/" target="_blank">
                      Detail/Catalogue
                    </a>
                  </li>
                </ul>
            </div>
        </div>
      </section>
    </>
  )
}

export default Events
