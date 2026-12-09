import { allPages, pageContent } from "../pages/content.js";
import { churchOfficeEmail, churchOfficePhone, churchOfficeTel } from "../data/contact.js";
import { eventDateLabel, eventStatus } from "../data/events.js";

export function SectionHeading({ eyebrow, title, copy = "", className = "", titleId = "" }) {
  const classes = ["hope-section-heading", className].filter(Boolean).join(" ");
  return (
    <div className={classes}>
      <p className="hope-eyebrow">{eyebrow}</p>
      <h2 id={titleId || undefined}>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

export function YouthIcon() {
  return (
    <svg viewBox="0 0 48 48" focusable="false">
      <circle cx="24" cy="15" r="6" />
      <path d="M12 40c0-7 4-11 12-11s12 4 12 11M10 18a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M38 18a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M3 38c0-5 3-8 8-8m26 0c5 0 8 3 8 8" />
    </svg>
  );
}

const icons = {
  youth: <YouthIcon />,
  card: (
    <svg viewBox="0 0 32 32">
      <rect
        x="3.5"
        y="7"
        width="25"
        height="18"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4 12h24M8 19h6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  ),
  message: (
    <svg viewBox="0 0 32 32">
      <path
        d="M6 6.5h20a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1-2.5 2.5H15l-7 4v-4H6A2.5 2.5 0 0 1 3.5 21V9A2.5 2.5 0 0 1 6 6.5Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M10 15.5h.1m5.9 0h.1m5.9 0h.1"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.8"
      />
    </svg>
  ),
};

function CardMedia({ image, icon }) {
  if (image) {
    return (
      <div className="hope-card-media">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt || ""}
          loading="lazy"
        />
      </div>
    );
  }
  return Object.hasOwn(icons, icon) ? (
    <div className="hope-card-media hope-card-media-icon" aria-hidden="true">
      <span>{icons[icon]}</span>
    </div>
  ) : null;
}

function CardAction({ action, title, hasRelatedLink }) {
  if (!action) return null;
  const stretch = action.wholeCard && !hasRelatedLink ? " hope-card-action-stretched" : "";
  const appearance = action.button ? "hope-button" : "hope-text-link";
  const label = action.accessibleLabel || (action.wholeCard ? `${action.label} — ${title}` : "");
  const arrow = action.external ? "↗" : "→";
  return (
    <div className="hope-card-footer">
      <a
        className={`${appearance}${stretch}`}
        href={action.href}
        aria-label={label || undefined}
        target={action.external ? "_blank" : undefined}
        rel={action.external ? "noopener noreferrer" : undefined}
      >
        {action.label}
        {action.arrow === false ? null : <span aria-hidden="true"> {arrow}</span>}
      </a>
    </div>
  );
}

function CardRelatedLinks({ related }) {
  if (!related) return null;
  const links = Array.isArray(related) ? related : [related];
  return (
    <div className="hope-card-related-links">
      {links.map((link) => (
        <a
          className="hope-card-related"
          href={link.href}
          data-hope-theme={link.theme || undefined}
          key={`${link.href}-${link.title}`}
        >
          <span>
            <strong>{link.title}</strong>
            {link.description ? <small>{link.description}</small> : null}
          </span>
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </div>
  );
}

export function InformationCard({
  page,
  title,
  titleSuffix,
  kicker,
  description,
  action,
  image,
  icon,
  related,
  theme,
}) {
  const destination = page && allPages.find(({ slug }) => slug === page);
  const heading = title ?? pageContent[page]?.title;
  const copy = description ?? pageContent[page]?.intro;
  const link = destination
    ? { label: "Learn more", wholeCard: true, href: destination.href, ...action }
    : action;
  return (
    <article className="hope-card hope-panel" data-hope-theme={theme || undefined}>
      <CardMedia image={image} icon={icon} />
      {kicker ? <p className="hope-card-kicker">{kicker}</p> : null}
      <h3 className={`hope-card-title${titleSuffix ? " hope-card-title-with-suffix" : ""}`}>
        {heading}
        {titleSuffix ? <span> {titleSuffix}</span> : null}
      </h3>
      {copy ? <p className="hope-card-description">{copy}</p> : null}
      <CardRelatedLinks related={related} />
      <CardAction action={link} title={heading} hasRelatedLink={Boolean(related)} />
    </article>
  );
}

export function InformationCardGrid({ cards, columns = 2, compact = false, label }) {
  return (
    <div
      className={`hope-card-grid hope-card-grid-${columns === 3 ? "three" : "two"}${compact ? " hope-card-grid-compact" : ""}`}
      role={label ? "group" : undefined}
      aria-label={label || undefined}
    >
      {cards.map((card, index) => (
        <InformationCard key={`${card.title || card.page}-${index}`} {...card} />
      ))}
    </div>
  );
}

export function OfficeContactActions({
  className = "hope-care-contact-links",
  emailClass = "hope-text-link",
  emailArrow = false,
  includeCallLabel = true,
}) {
  return (
    <div className={className}>
      <a className={emailClass} href={`mailto:${churchOfficeEmail}`}>
        Email the church office
        {emailArrow ? (
          <>
            {" "}
            <span aria-hidden="true">→</span>
          </>
        ) : null}
      </a>
      <a className="hope-text-link" href={churchOfficeTel}>
        {includeCallLabel ? "Call " : ""}
        {churchOfficePhone}
      </a>
    </div>
  );
}

export function CareContactCard({
  photo,
  kicker = "Church office",
  title = "Get in touch.",
  description = "Call or email us, and we will connect you with someone who can help.",
}) {
  return (
    <div className={photo ? "hope-care-support-layout" : "hope-care-contact-only"}>
      {photo ? (
        <figure className="hope-care-support-photo">
          <img src={photo.src} alt={photo.alt} width="1800" height="1200" loading="lazy" />
        </figure>
      ) : null}
      <article
        className={`hope-care-contact-card${photo ? " hope-care-contact-card-with-photo" : ""}`}
      >
        <div className="hope-care-contact-copy">
          <p className="hope-card-kicker">{kicker}</p>
          <h3>{title}</h3>
          <p>{description}</p>
          <OfficeContactActions emailArrow />
        </div>
      </article>
    </div>
  );
}

export function StaffProfileCard({ profile, officeEmail }) {
  const phone = profile.phone || "";
  const image = typeof profile.image === "string" ? profile.image.trim() : "";
  return (
    <article className="hope-staff-card hope-panel">
      {image ? (
        <img
          className={`hope-staff-photo${profile.imageFocus === "left" ? " hope-staff-photo-focus-left" : ""}`}
          src={image}
          width="720"
          height="540"
          alt={profile.imageAlt || `Photo of ${profile.name}`}
          loading="lazy"
        />
      ) : (
        <div
          className="hope-staff-avatar"
          role="img"
          aria-label={`Portrait not yet available for ${profile.name}`}
        >
          <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
            <circle cx="48" cy="33" r="17" />
            <path d="M17 83c2-18 14-29 31-29s29 11 31 29a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3Z" />
          </svg>
        </div>
      )}
      <div className="hope-staff-copy">
        {profile.placeholder ? <p className="hope-staff-placeholder-label">Coming soon</p> : null}
        <p className="hope-card-kicker">{profile.title}</p>
        <h3>{profile.name}</h3>
        <p className="hope-staff-bio">{profile.bio}</p>
        {profile.placeholder ? (
          <p className="hope-staff-email-placeholder">Staff details will be added soon.</p>
        ) : (
          <div className="hope-staff-contacts">
            <a className="hope-text-link" href={`mailto:${profile.email || officeEmail}`}>
              {profile.email ? `Email ${profile.name}` : "Email the church office"}{" "}
              <span aria-hidden="true">→</span>
            </a>
            {phone ? (
              <a className="hope-text-link" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                Call {phone}
              </a>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}

const eventImageShapes = {
  wide: { width: 16, height: 9 },
  standard: { width: 4, height: 3 },
  square: { width: 1, height: 1 },
  portrait: { width: 3, height: 4 },
};

function eventImageLayout(event) {
  if (event.imageShape && eventImageShapes[event.imageShape]) {
    return eventImageShapes[event.imageShape];
  }
  return { width: event.imageWidth || 16, height: event.imageHeight || 9 };
}

function eventImageSource(image) {
  if (/^https?:\/\//i.test(image)) return image;

  const normalized = String(image || "")
    .replaceAll("\\", "/")
    .trim();
  const publicImagePath = normalized.match(/(?:^|\/)images\/(.+)$/i)?.[1];
  const path =
    publicImagePath ||
    normalized.replace(/^\/+/, "").replace(/^(?:src\/assets\/|assets\/)?images\//i, "");

  return `${import.meta.env.BASE_URL}images/${path}`;
}

export function EventCard({ event }) {
  const { width, height } = eventImageLayout(event);
  const square = width / height >= 0.9 && width / height <= 1.1;
  return (
    <article className="hope-event-card hope-panel">
      <a
        className="hope-event-card-link"
        href={`/pages/event-detail.html?event=${encodeURIComponent(event.slug)}`}
      >
        <span className="hope-event-image-frame">
          <img
            className={`hope-event-image${square ? " hope-event-image-square" : ""}`}
            src={eventImageSource(event.image)}
            width={width}
            height={height}
            alt={event.imageAlt}
            loading="lazy"
          />
        </span>
        <div className="hope-event-card-copy">
          <span className="hope-event-status">{eventStatus(event)}</span>
          <h3>{event.title}</h3>
          <p>
            <time dateTime={event.dateTime}>{eventDateLabel(event.dateTime)}</time>
            <br />
            {event.time}
          </p>
          <span className="hope-event-more">
            View event details <span aria-hidden="true">↗</span>
          </span>
        </div>
      </a>
    </article>
  );
}

export function EventDetailCard({
  event,
  eventsHref,
  officeEmail,
  dateLabel = eventDateLabel(event.dateTime),
  status = eventStatus(event),
}) {
  const { width, height } = eventImageLayout(event);
  const square = width / height >= 0.9 && width / height <= 1.1;
  return (
    <>
      <a className="hope-event-back" href={eventsHref}>
        ← All events
      </a>
      <article
        className={`hope-event-detail-card hope-panel${square ? " hope-event-detail-card-square" : ""}`}
      >
        <figure
          className="hope-event-detail-poster"
          style={{ "--hope-event-poster-ratio": `${width} / ${height}` }}
        >
          <img
            src={eventImageSource(event.image)}
            width={width}
            height={height}
            alt={event.imageAlt}
            fetchPriority="high"
          />
        </figure>
        <div className="hope-event-detail-copy">
          <p className="hope-event-status">{status}</p>
          <h1>{event.title}</h1>
          <p className="hope-event-detail-description">{event.description}</p>
          <dl className="hope-event-detail-facts">
            <div>
              <dt>Date</dt>
              <dd>
                <time dateTime={event.dateTime}>{dateLabel}</time>
              </dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{event.time}</dd>
            </div>
            {event.location ? (
              <div>
                <dt>Location</dt>
                <dd>
                  {event.directionsUrl ? (
                    <a
                      className="hope-event-location-link"
                      href={event.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get directions to ${[event.location, event.address].filter(Boolean).join(", ")}`}
                    >
                      {event.location}
                      {event.address ? (
                        <>
                          <br />
                          <span>{event.address}</span>
                        </>
                      ) : null}{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <>
                      {event.location}
                      {event.address ? (
                        <>
                          <br />
                          <span>{event.address}</span>
                        </>
                      ) : null}
                    </>
                  )}
                </dd>
              </div>
            ) : null}
          </dl>
          <div className="hope-event-detail-actions">
            {event.registrationUrl ? (
              <a
                className="hope-button"
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {event.registrationLabel || "Register here"} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <div className="hope-event-contact">
              <span className="hope-event-contact-label">Questions?</span>
              <a className="hope-text-link" href={`mailto:${officeEmail}`}>
                Contact the church office
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export function SiteMarkup({ html }) {
  return <div className="hope-react-shell" dangerouslySetInnerHTML={{ __html: html }} />;
}
