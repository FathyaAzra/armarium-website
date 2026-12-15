import EventCards from './components/event-card.jsx';

function Events() {
  return (
    <>
      <section id="home-page">
        <h1>Events</h1>
        <section id="spacer"></section>
        <div className="ongoing-section">
          <h2>On-going/Upcoming Events</h2>
          <p>
            Events/Activities ARMARIUM joined in/will join
          </p>
          <EventCards status="ongoing" />
        </div>
        <section id="spacer"></section>
        <div className="past-section">
          <h2>Past Events</h2>
          <p>
            Archive of ARMARIUM/Lubang Tupai Events/Activities
          </p>
          <EventCards status="past" />
        </div>
      </section>
    </>
  );
}

export default Events;