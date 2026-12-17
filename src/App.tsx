import { FormEvent, useEffect, useMemo, useState } from "react";
import { properties, propertyTypes, type Property, type PropertyImage, type Region } from "./data/properties";

const regions: { name: Region; image: string }[] = [
  {
    name: "Luzon",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Visayas",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Mindanao",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  },
];


function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(price);
}

function getRoomCounts(size: string) {
  return {
    bedrooms: size.match(/(\d+)\s+bedrooms?/i)?.[1] ?? "N/A",
    bathrooms: size.match(/(\d+)\s+bathrooms?/i)?.[1] ?? "N/A",
  };
}

type Reservation = {
  id: string;
  propertyId: number;
  propertyName: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
};

function PropertyDetail({
  property,
  onBack,
  onChat,
}: {
  property: Property;
  onBack: () => void;
  onChat: () => void;
}) {
  const [mainImage, setMainImage] = useState<PropertyImage>({ src: property.image, alt: property.imageAlt });
  const [reservationMode, setReservationMode] = useState<"reservation" | "viewing" | null>(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [storageError, setStorageError] = useState("");
  const now = new Date();
  const minimumDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  useEffect(() => {
    try {
      const savedIds: number[] = JSON.parse(localStorage.getItem("elite-estate-saved-properties") ?? "[]");
      setSaved(savedIds.includes(property.id));
    } catch {
      setStorageError("Saved properties could not be loaded from this browser.");
    }
  }, [property.id]);

  function toggleSaved() {
    try {
      const savedIds: number[] = JSON.parse(localStorage.getItem("elite-estate-saved-properties") ?? "[]");
      const next = saved
        ? savedIds.filter((id) => id !== property.id)
        : [...new Set([...savedIds, property.id])];
      localStorage.setItem("elite-estate-saved-properties", JSON.stringify(next));
      setSaved(!saved);
      setStorageError("");
    } catch {
      setStorageError("This browser could not save the property. Please check local storage permissions.");
    }
  }

  function openReservation(mode: "reservation" | "viewing") {
    setReservationMode(mode);
    setReservation(null);
    setErrors({});
    window.setTimeout(() => document.getElementById("reservation-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7 || form.phone.replace(/\D/g, "").length > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.preferredDate || form.preferredDate < minimumDate) {
      nextErrors.preferredDate = "Please choose today or a future date.";
    }
    if (!form.preferredTime) nextErrors.preferredTime = "Please choose a preferred time.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const newReservation: Reservation = {
      id: `${Date.now()}-${property.id}`,
      propertyId: property.id,
      propertyName: property.name,
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const savedReservations: Reservation[] = JSON.parse(localStorage.getItem("elite-estate-reservations") ?? "[]");
      localStorage.setItem("elite-estate-reservations", JSON.stringify([...savedReservations, newReservation]));
      setReservation(newReservation);
      setStorageError("");
    } catch {
      setStorageError("Your request could not be saved in this browser. Please try again.");
    }
  }

  const rooms = getRoomCounts(property.size);

  return (
    <main className="property-page">
      <div className="property-page-container">
        <button className="back-to-properties" type="button" onClick={onBack}>← Back to properties</button>
        <div className="property-page-layout">
          <div className="property-page-primary">
            <section className="property-page-gallery" aria-label={`${property.name} photos`}>
              <img className="property-page-main-image" src={mainImage.src} alt={mainImage.alt} />
              <div className="property-page-thumbnails">
                {[{ src: property.image, alt: property.imageAlt }, ...property.images].map((image, index) => (
                  <button
                    className={`property-page-thumbnail${mainImage.src === image.src ? " is-active" : ""}`}
                    key={image.src}
                    type="button"
                    aria-label={`Show property photo ${index + 1}`}
                    aria-pressed={mainImage.src === image.src}
                    onClick={() => setMainImage(image)}
                  >
                    <img src={image.src} alt={image.alt} />
                  </button>
                ))}
              </div>
            </section>

            <article className="property-page-information">
              <span className="property-type-badge">{property.type}</span>
              <h1>{property.name}</h1>
              <p className="property-page-location">{property.location}</p>
              <p className="property-page-region">{property.region}, Philippines</p>
              <p className="property-page-price-mobile">{formatPrice(property.price)}</p>
              <p className="property-page-size">{property.size}</p>
              <div className="property-room-facts">
                <div><strong>{rooms.bedrooms}</strong><span>Bedrooms</span></div>
                <div><strong>{rooms.bathrooms}</strong><span>Bathrooms</span></div>
                <div><strong>{property.type}</strong><span>Property type</span></div>
              </div>
              <section className="property-description">
                <h2>About this property</h2>
                <p>{property.description}</p>
              </section>
              <section className="property-features">
                <h2>Features</h2>
                <ul>{property.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </section>
            </article>

            {reservationMode && (
              <section className="reservation-section" id="reservation-form">
                {reservation ? (
                  <div className="reservation-success" role="status">
                    <span className="success-check">✓</span>
                    <h2>Reservation Request Sent!</h2>
                    <p>Your request for <strong>{reservation.propertyName}</strong> has been received.</p>
                    <p>Preferred date: <strong>{reservation.preferredDate}</strong> · Time: <strong>{reservation.preferredTime}</strong></p>
                  </div>
                ) : (
                  <>
                    <p className="eyebrow eyebrow-dark">{reservationMode === "viewing" ? "Plan a visit" : "Take the next step"}</p>
                    <h2>{reservationMode === "viewing" ? "Schedule a Viewing" : "Reserve This Property"}</h2>
                    <form className="reservation-form" onSubmit={submitReservation} noValidate>
                      <label>
                        Full Name
                        <input autoComplete="name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} aria-invalid={Boolean(errors.fullName)} />
                        {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                      </label>
                      <label>
                        Email
                        <input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} aria-invalid={Boolean(errors.email)} />
                        {errors.email && <span className="field-error">{errors.email}</span>}
                      </label>
                      <label>
                        Phone Number
                        <input type="tel" autoComplete="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} aria-invalid={Boolean(errors.phone)} />
                        {errors.phone && <span className="field-error">{errors.phone}</span>}
                      </label>
                      <div className="reservation-date-time">
                        <label>
                          Preferred Date
                          <input type="date" min={minimumDate} value={form.preferredDate} onChange={(event) => setForm({ ...form, preferredDate: event.target.value })} aria-invalid={Boolean(errors.preferredDate)} />
                          {errors.preferredDate && <span className="field-error">{errors.preferredDate}</span>}
                        </label>
                        <label>
                          Preferred Time
                          <input type="time" value={form.preferredTime} onChange={(event) => setForm({ ...form, preferredTime: event.target.value })} aria-invalid={Boolean(errors.preferredTime)} />
                          {errors.preferredTime && <span className="field-error">{errors.preferredTime}</span>}
                        </label>
                      </div>
                      <label>
                        Message <span className="optional-label">(optional)</span>
                        <textarea rows={4} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
                      </label>
                      {storageError && <p className="reservation-storage-error" role="alert">{storageError}</p>}
                      <button className="button button-primary reservation-submit" type="submit">Submit Reservation</button>
                    </form>
                  </>
                )}
              </section>
            )}
          </div>

          <aside className="property-action-card">
            <p className="property-action-price">{formatPrice(property.price)}</p>
            <p className="property-action-summary">{property.type} <span>·</span> {property.size}</p>
            <button className="property-action-button action-viewing" type="button" onClick={() => openReservation("viewing")}>Schedule a Viewing</button>
            <button className="property-action-button action-reserve" type="button" onClick={() => openReservation("reservation")}>Reserve This Property</button>
            <button className={`property-action-button action-secondary${saved ? " is-saved" : ""}`} type="button" onClick={toggleSaved}>
              <span aria-hidden="true">{saved ? "♥" : "♡"}</span> {saved ? "Saved Property" : "Save Property"}
            </button>
            <button className="property-action-button action-secondary" type="button" onClick={onChat}>
              <span aria-hidden="true">▱</span> Chat with Agent
            </button>
            {storageError && !reservationMode && <p className="property-save-error" role="alert">{storageError}</p>}
          </aside>
        </div>
      </div>
    </main>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("Any property type");
  const [budget, setBudget] = useState("Any budget");
  const [search, setSearch] = useState({ location: "", type: "", budget: "" });
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [selectedType, setSelectedType] = useState("All");
  const [browsingAllProperties, setBrowsingAllProperties] = useState(false);
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const propertyRouteMatch = pathname.match(/^\/properties\/(\d+)\/?$/);
  const routeProperty = propertyRouteMatch
    ? properties.find((property) => property.id === Number(propertyRouteMatch[1]))
    : undefined;
  const isAboutRoute = pathname === "/about";

  function navigateToPage(path: string) {
    window.history.pushState({}, "", path);
    setPathname(window.location.pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function navigateToProperty(property: Property) {
    window.history.pushState({}, "", `/properties/${property.id}`);
    setPathname(window.location.pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function backToProperties() {
    window.history.pushState({}, "", "/#properties");
    setPathname("/");
    setBrowsingAllProperties(true);
    window.setTimeout(() => document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" }), 0);
  }

  const visibleProperties = useMemo(() => {
    const query = search.location.trim().toLowerCase();
    const showingFeatured = !browsingAllProperties && !selectedRegion && !query && !search.type && !search.budget;
    return properties.filter((property) => {
      const matchesLocation =
        !query ||
        property.location.toLowerCase().includes(query);
      const matchesType = !search.type || property.type === search.type;
      const matchesRegionType = selectedType === "All" || property.type === selectedType;
      const maximum = search.budget ? Number(search.budget) : Infinity;
      const matchesRegion = !selectedRegion || property.region === selectedRegion;
      const matchesFeatured = !showingFeatured || property.featured === true;
      return matchesLocation && matchesType && matchesRegionType && property.price <= maximum && matchesRegion && matchesFeatured;
    });
  }, [search, selectedRegion, selectedType, browsingAllProperties]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBrowsingAllProperties(true);
    setSelectedRegion(null);
    setSearch({
      location,
      type: propertyType === "Any property type" ? "" : propertyType,
      budget: budget === "Any budget" ? "" : budget,
    });
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  }


  return (
    <>
      <header className={`site-header${menuOpen ? " menu-open" : ""}${routeProperty || isAboutRoute ? " detail-header" : ""}`}>
        <a className="brand" href="/" aria-label="Elite Estate home">
          <span className="brand-mark">EE</span>
          <span className="brand-name"><span>Elite</span> <span>Estate</span></span>
        </a>
        <div className="header-links">
          <nav className="main-nav" aria-label="Main navigation">
            <a href="/" onClick={(event) => { event.preventDefault(); setMenuOpen(false); navigateToPage("/"); }}>Home</a>
            <a href={routeProperty || isAboutRoute ? "/#properties" : "#properties"} onClick={(event) => { event.preventDefault(); setMenuOpen(false); if (routeProperty || isAboutRoute) { navigateToPage("/#properties"); window.setTimeout(() => document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" }), 0); } else { document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" }); } }}>Properties</a>
            <a href="/about" onClick={(event) => { event.preventDefault(); setMenuOpen(false); navigateToPage("/about"); }}>About Us</a>
            <a href={routeProperty || isAboutRoute ? "/#contact" : "#contact"} onClick={(event) => { event.preventDefault(); setMenuOpen(false); if (routeProperty || isAboutRoute) { navigateToPage("/#contact"); window.setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 0); } else { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); } }}>Contact</a>
          </nav>
          <div className="auth-actions">
            <a className="login-link" href="#login">Login</a>
            <a className="signup-link" href="#signup">Sign Up</a>
          </div>
        </div>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      {routeProperty ? (
        <PropertyDetail property={routeProperty} onBack={backToProperties} onChat={() => setChatOpen(true)} />
      ) : isAboutRoute ? (
        <main>
          <section className="about-section section">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85"
                alt="Warm, light-filled modern home"
              />
              <div className="image-note"><strong>18</strong><span>years of finding<br />the right place</span></div>
            </div>
            <div className="about-copy">
              <p className="eyebrow eyebrow-dark">More than a property</p>
              <h2>We help you find<br />where life <em>happens.</em></h2>
              <p>
                A home is more than an address. It’s where life unfolds. Our local
                experts make finding your next chapter feel simple, personal, and
                genuinely exciting.
              </p>
              <a className="button button-outline" href="/#contact" onClick={(event) => { event.preventDefault(); navigateToPage("/#contact"); window.setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 0); }}>Get to know us <ArrowRight /></a>
              <div className="about-points">
                <div><strong>01</strong><span>People-first guidance</span></div>
                <div><strong>02</strong><span>Local expertise, nationwide</span></div>
              </div>
            </div>
          </section>
        </main>
      ) : (
      <>
      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow"><span /> Philippines’ premier property platform</p>
            <h1>Find a Place You’ll<br /><em>Love</em> to Call Home</h1>
            <p className="hero-copy">
              Discover houses, condominiums, commercial spaces, offices, and other
              premium properties across the Philippines.
            </p>
            <a className="button button-primary hero-button" href="#properties">
              Explore properties <ArrowRight />
            </a>
          </div>
          <div className="hero-stats" aria-label="Elite Estate in numbers">
            <div><strong>20<span>+</span></strong><small>Properties</small></div>
            <div><strong>18</strong><small>Locations</small></div>
            <div><strong>98<span>%</span></strong><small>Satisfied clients</small></div>
          </div>
          <a className="scroll-cue" href="#property-search"><span /> Scroll to explore</a>
        </section>

        <section className="search-section" id="property-search" aria-label="Search properties">
          <form className="search-card" onSubmit={handleSearch}>
            <label className="search-field location-field">
              <span className="field-label">Location</span>
              <span className="field-control">
                <SearchIcon />
                <input
                  type="search"
                  placeholder="City, neighborhood, or ZIP"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </span>
            </label>
            <label className="search-field">
              <span className="field-label">Property type</span>
              <select value={propertyType} onChange={(event) => setPropertyType(event.target.value)}>
                <option>Any property type</option>
                {propertyTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="search-field">
              <span className="field-label">Price range</span>
              <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                <option>Any budget</option>
                <option value="20000000">Up to ₱20M</option>
                <option value="30000000">Up to ₱30M</option>
                <option value="50000000">Up to ₱50M</option>
              </select>
            </label>
            <button className="button button-primary search-button" type="submit">
              <SearchIcon /> Search properties
            </button>
          </form>
        </section>

        <section className="section properties-section" id="properties">
          <div className="section-heading">
            <div>
              <p className="eyebrow eyebrow-dark">Handpicked for you</p>
              <h2>{selectedRegion ? <>Explore <em>{selectedRegion}</em> properties</> : browsingAllProperties ? <>Explore <em>all properties</em></> : <>Featured <em>Properties</em></>}</h2>
              {!selectedRegion && !browsingAllProperties && (
                <p className="section-intro">Discover our top picks across Luzon, Visayas, and Mindanao.</p>
              )}
            </div>
            {selectedRegion ? (
              <button className="text-link" type="button" onClick={() => {
                setSelectedRegion(null);
                setSelectedType("All");
              }}>
                Back to regions <ArrowRight />
              </button>
            ) : (
              <a
                className="text-link"
                href="#properties"
                onClick={(event) => {
                  event.preventDefault();
                  setLocation("");
                  setPropertyType("Any property type");
                  setBudget("Any budget");
                  setSearch({ location: "", type: "", budget: "" });
                  setSelectedType("All");
                  setBrowsingAllProperties(true);
                  document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View all properties <ArrowRight />
              </a>
            )}
          </div>
          {selectedRegion && (
            <div className="region-filter">
              <label htmlFor="region-property-type">Filter by property type</label>
              <select id="region-property-type" value={selectedType} onChange={(event) => setSelectedType(event.target.value)}>
                <option>All</option>
                {propertyTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </div>
          )}
          {selectedRegion ? (
            visibleProperties.length ? (
              <div className="property-grid">
                {visibleProperties.map((property) => (
                  <article className="property-card" key={property.id}>
                    <div className="property-image">
                      <img src={property.image} alt={property.imageAlt} loading="lazy" />
                      {property.tag && <span className="property-tag">{property.tag}</span>}
                      <span className="property-type-badge">{property.type}</span>
                    </div>
                    <div className="property-details">
                      <div className="property-price">{formatPrice(property.price)}</div>
                      <h3>{property.name}</h3>
                      <p className="property-location">{property.location}</p>
                      <div className="property-meta"><span>{property.size}</span></div>
                      <button className="button button-outline property-detail-button" type="button" onClick={() => navigateToProperty(property)}>
                        View details <ArrowRight />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : properties.some((property) => property.region === selectedRegion) ? (
              <div className="empty-results">
                <h3>No homes found just yet</h3>
                <p>Try a different location or broaden your search filters.</p>
                <button className="text-link" type="button" onClick={() => {
                  setLocation("");
                  setPropertyType("Any property type");
                  setBudget("Any budget");
                  setSearch({ location: "", type: "", budget: "" });
                }}>
                  Clear filters <ArrowRight />
                </button>
              </div>
            ) : (
              <div className="empty-results region-empty">
                <p>No properties available in this region yet.</p>
              </div>
            )
          ) : browsingAllProperties ? (
            <div className="region-grid">
              {regions.map((region) => {
                const count = properties.filter((property) => property.region === region.name).length;
                return (
                  <button
                    className="region-card"
                    key={region.name}
                    type="button"
                    style={{ backgroundImage: `linear-gradient(180deg, rgba(20, 27, 24, .12), rgba(20, 27, 24, .72)), url("${region.image}")` }}
                    onClick={() => {
                      setSelectedType("All");
                      setSelectedRegion(region.name);
                    }}
                  >
                    <span className="region-card-copy">
                      <strong>{region.name}</strong>
                      <small>{count} {count === 1 ? "property" : "properties"}</small>
                    </span>
                    <span className="region-card-arrow"><ArrowRight /></span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="property-grid">
              {visibleProperties.map((property) => (
                <article className="property-card" key={property.id}>
                  <div className="property-image">
                    <img src={property.image} alt={property.imageAlt} loading="lazy" />
                    {property.tag && <span className="property-tag">{property.tag}</span>}
                    <span className="property-type-badge">{property.type}</span>
                  </div>
                  <div className="property-details">
                    <div className="property-price">{formatPrice(property.price)}</div>
                    <h3>{property.name}</h3>
                    <p className="property-location">{property.location}</p>
                    <div className="property-meta"><span>{property.size}</span></div>
                    <button className="button button-outline property-detail-button" type="button" onClick={() => navigateToProperty(property)}>
                      View details <ArrowRight />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="why-choose-section" aria-labelledby="why-choose-heading">
          <div className="why-choose-heading">
            <p>Why Choose Us</p>
            <h2 id="why-choose-heading">The Elite Estate Advantage</h2>
          </div>
          <div className="why-choose-grid">
            <article className="why-choose-card">
              <div className="why-choose-icon" aria-hidden="true">✓</div>
              <h3>Verified Listings.</h3>
              <p>Every property is verified by licensed PRC brokers and developers.</p>
            </article>
            <article className="why-choose-card">
              <div className="why-choose-icon" aria-hidden="true">★</div>
              <h3>Trusted Agents.</h3>
              <p>Our network of PRC-licensed professionals spans all major cities.</p>
            </article>
            <article className="why-choose-card">
              <div className="why-choose-icon" aria-hidden="true">◈</div>
              <h3>Easy Reservations.</h3>
              <p>Reserve your dream property or schedule a viewing in minutes.</p>
            </article>
          </div>
        </section>


        <section className="contact-banner" id="contact">
          <div>
            <p className="eyebrow">Your next chapter starts here</p>
            <h2>Let’s find your <em>place.</em></h2>
          </div>
          <a className="button button-light" href="mailto:hello@eliteestate.ph">
            Talk to our team <ArrowRight />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="/">
          <span className="brand-mark">EE</span>
          <span>Elite Estate</span>
        </a>
        <span>© 2025 Elite Estate Philippines</span>
        <div><a href="#properties">Properties</a><a href="/about">About</a><a href="#contact">Contact</a></div>
      </footer>
      </>
      )}

      <div className="chat-widget">
        {chatOpen && (
          <div className="chat-panel" role="dialog" aria-label="Chat with an agent">
            <div className="chat-panel-head"><span className="agent-avatar">EE</span><span><strong>Elite Estate</strong><small>Usually replies in a few minutes</small></span><button type="button" aria-label="Close chat" onClick={() => setChatOpen(false)}>×</button></div>
            <p className="chat-message">Hi there! Looking for a place to call home? Tell us what you have in mind and an agent will be in touch.</p>
            <a className="button button-primary chat-start" href="mailto:hello@eliteestate.ph">Start a conversation <ArrowRight /></a>
          </div>
        )}
        <button className="chat-button" type="button" aria-expanded={chatOpen} onClick={() => setChatOpen((open) => !open)}>
          <span className="chat-icon">✦</span> {chatOpen ? "Close chat" : "Chat with an agent"}
        </button>
      </div>
    </>
  );
}

export default App;
