import '../styles/events.css';

/*
  Add new events to this list. The site sorts them and moves each one from
  "Upcoming" to "Past event" by itself once its `end` time has passed.
  Times are Pakistan time (+05:00).

  To add photos after an event, upload .webp files to
  public/assets/images/events/ and list the file names in `photos`:
    photos: ['ai-seminar-1.webp', 'ai-seminar-2.webp'],
*/
const EVENTS = [
  {
    title: 'AI History & Personal Branding on LinkedIn',
    speaker: 'Dr. Wasim Ahmad Khan',
    start: '2026-12-24T11:00:00+05:00',
    end: '2026-12-24T13:00:00+05:00',
    venue: 'NCBA&E, Gulberg Campus',
    photos: [],
  },
];

const format = (iso, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', ...options }).format(new Date(iso));

const time = (iso) => format(iso, { hour: 'numeric', minute: '2-digit' });

function EventCard({ event, isPast }) {
  return (
    <article className={`event-card${isPast ? ' event-card--past' : ''}`}>
      <time className="event-date" dateTime={event.start}>
        <span className="event-date__month">{format(event.start, { month: 'long' })}</span>
        <span className="event-date__day">{format(event.start, { day: 'numeric' })}</span>
        <span>{format(event.start, { weekday: 'long' })}</span>
      </time>
      <div className="event-body">
        <span className="event-status">{isPast ? 'Past event' : 'Upcoming'}</span>
        <h3>{event.title}</h3>
        <dl className="event-details">
          <div>
            <dt>Speaker</dt>
            <dd>{event.speaker}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{time(event.start)} – {time(event.end)}</dd>
          </div>
          <div>
            <dt>Venue</dt>
            <dd>{event.venue}</dd>
          </div>
        </dl>
        {event.photos.length > 0 && (
          <div className="event-photos">
            {event.photos.map((file, index) => (
              <img
                key={file}
                src={`/assets/images/events/${file}`}
                alt={`${event.title}, photo ${index + 1}`}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function EventsSection() {
  const now = Date.now();
  const isPast = (event) => new Date(event.end).getTime() <= now;
  const startOf = (event) => new Date(event.start).getTime();

  // Upcoming first (soonest at the top), then past events (latest first).
  const upcoming = EVENTS.filter((e) => !isPast(e)).sort((a, b) => startOf(a) - startOf(b));
  const past = EVENTS.filter(isPast).sort((a, b) => startOf(b) - startOf(a));

  return (
    <section className="events-section" id="events">
      <div className="section-header max-lg:px-4">
        <span className="section-subtitle">EVENTS</span>
        <h2 className="max-lg:!text-3xl">🚀 Our Events 🚀</h2>
      </div>
      <div className="events-list">
        {[...upcoming, ...past].map((event) => (
          <EventCard key={`${event.start}-${event.title}`} event={event} isPast={isPast(event)} />
        ))}
      </div>
    </section>
  );
}
