
import { useEffect, useState } from "react";
import { getEvents } from "../data/events";

function EventCards({ status }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEvents()
      .then((data) => setEvents(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading events...</p>;

  const filteredEvents = events.filter(
    (event) =>
      event.status?.trim().toLowerCase() === status
  );

  return (
    <div className="event-cards">
      <ul>
        {filteredEvents.map((event) => (
          <li className="card" key={event.id}>
            <img
              src={event.image}
              alt={event.name}
            />

            <h3>{event.name}</h3>

            <p>Table No. : {event.table}</p>

            <a href={`/eventdetail#${event.id}`}>
              Detail/Catalogue
            </a>
          </li>
        ))}
      </ul>

      {filteredEvents.length === 0 && (
        <p>No {status} events available.</p>
      )}
    </div>
  );
}

export default EventCards;
