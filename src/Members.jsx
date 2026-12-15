import ArtistCards from './components/artist-card.jsx';

function Members() {
  return (
    <>
      <section id="home-page">
        <h1>Lineup</h1>
        <section id="spacer"></section>

        <div className="artist-section">
            <h2>Artists</h2>
            <p>we're drawer and we draw</p>
            <ArtistCards />
        </div>
        <section id="spacer"></section>

        <div className="staff-section">
            <h2>Staffs</h2>
            <p>behind the scene appreciation</p>
            <div className="staff-card">
                <ul>
                  <li className="staffcard">
                      <a href="/" target="_blank">
                          <h3>Sam Oscar</h3>
                      </a>
                    </li>
                    <li className="staffcard">
                      <a href="/" target="_blank">
                          <h3>Altersky</h3>
                      </a>
                    </li>
                </ul>
            </div>
        </div>
      </section>
    </>
  )
}

export default Members
