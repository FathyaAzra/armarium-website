function Home() {
  return (
    <>
      <section id="home-page">
        <section className="hero">
            <h1>Welcome to ARMARIUM website</h1>
            <div className="desc">
                <div className="desc-right">
                    {/* logo image */}
                    <h2>ARMARIUM</h2>
                </div>
                <div className="desc-left">
                    <p>ARMARIUM (formerly named "Lubang Tupai") is an artist/creator circle originate from our love to Hololive Vtuber (especially Ayunda Risu), rebranding as ARMARIUM at 2026 to expand our market as artists. We're NOT affiliated with Cover Corporation</p>
                    <div className="desc-nav">
                        <ul>
                            <li>
                            <a className="button" href="/" target="_blank">
                                {/* <svg
                                className="button-icon"
                                role="presentation"
                                aria-hidden="true"
                                >
                                <use href="/"></use>
                                </svg> */}
                                Members
                            </a>
                            </li>
                            <li>
                            <a className="button2" href="/" target="_blank">
                                {/* <svg
                                className="button-icon"
                                role="presentation"
                                aria-hidden="true"
                                >
                                <use href="/"></use>
                                </svg> */}
                                Events
                            </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
        <section id="spacer"></section>
        <div className="information">
        <section className="ongoing-section">
            <h2>Ongoing Events</h2>
            <div className="ongoing-list">
                {/* card list ongoing events */}
            </div>
        </section>
        <section id="spacer"></section>
        <section className="artist-lineup">
            <h2>Artist Lineup</h2>
            {/* card list artist lineup */}
        </section>
        <section id="spacer"></section>
        <section className="x-posts">
            <h2>Latest Updates</h2>
            <div className="twitter-list">
                {/* card list latest posts */}
            </div>
        </section>

        </div>
      </section>
    </>
  )
}

export default Home
