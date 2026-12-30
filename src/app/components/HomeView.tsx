"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ProtectedEmail from "./ProtectedEmail";

const SERVICE_SIZES = "(max-width: 600px) 100vw, (max-width: 768px) 50vw, (max-width: 1100px) 33vw, 20vw";
const PROJECT_SIZES = "(max-width: 600px) 100vw, 30vw";

// popup forms opened from the photo-break buttons
const MODALS = {
  battery: {
    title: "Request a site assessment or intro call",
    inquiry: "Massachusetts battery incentive",
    siteAddressRequired: false,
  },
  greenRoof: {
    title: "Request a quote and site walk",
    inquiry: "Green roof maintenance quote and site walk",
    siteAddressRequired: true,
  },
} as const;

type ModalKind = keyof typeof MODALS;

export default function HomeView() {
  // id of the photo-break whose button is showing (the one under the viewport center)
  const [visibleBreak, setVisibleBreak] = useState<string | null>(null);

  // which popup form is open
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const closeModal = () => setActiveModal(null);
  const modal = activeModal ? MODALS[activeModal] : null;

  // center the green roof photo-break so its button fades in
  const scrollToGreenRoof = () => {
    document
      .getElementById("green-roof-break")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // prevent rapid/bot resubmission
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [modalSubmitting, setModalSubmitting] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".photo-break"));
    if (!sections.length) return;

    const centeredBreak = () => {
      const midY = window.innerHeight / 2;
      const hit = sections.find((section) => {
        const r = section.getBoundingClientRect();
        return r.top <= midY && r.bottom >= midY;
      });
      return hit?.id ?? null;
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisibleBreak(centeredBreak());
        ticking = false;
      });
    };

    // initial + listeners
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* VIDEO BACKGROUND FIXED */}
      <section className="video-header">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/droneWebsite-poster.jpg"
          className="video-background"
        >
          {/* crisp 1080p AV1 for larger screens; browsers without AV1 and phones get the 720p files */}
          <source
            src="/videos/droneWebsite-1080.av1.mp4"
            type='video/mp4; codecs="av01.0.08M.08"'
            media="(min-width: 768px)"
          />
          <source src="/videos/droneWebsite-small.webm" type="video/webm" />
          <source src="/videos/droneWebsite-small.mp4" type="video/mp4" />
        </video>

        <div className="video-overlay">
          <h1 className="tagline">Future-proofing the built environment</h1>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="page-section services">
        <div className="services-content">
          <div className="section-text">
            <h2>SERVICES</h2>
            <div className="services-grid">
              <div className="service-card">
                <Image src="/photos/banneker.jpg" alt="Rooftop solar PV array on a school building" width={1600} height={1200} sizes={SERVICE_SIZES} />
                <h3>Solar, Battery Storage & EV Infrastructure</h3>
                <p>
                  We design and deliver integrated clean energy systems that
                  prepare your roofs, land, or parking areas for solar, batteries, and electric
                  vehicle charging. Our make-ready assessments and designs optimize site
                  electrical capacity and routing for long term resiliency and scalability.
                </p>
              </div>

              <div className="service-card">
                <Image src="/photos/batteries3.jpg" alt="Battery energy storage system (BESS) containers" width={1600} height={1067} sizes={SERVICE_SIZES} />
                <h3>Energy Optimization & Management</h3>
                <p>
                  We use data-driven insights to optimize building performance, integrating
                  battery storage, load shifting, and peak demand strategies to lower costs
                  and emissions. We&apos;ll help you take advantage of every applicable rebate,
                  production incentive, and tax credit during your energy upgrade.
                </p>
              </div>

              <div className="service-card">
                <Image src="/photos/feasibility.jpg" alt="Contractor working on a rooftop solar installation" width={1600} height={1200} sizes={SERVICE_SIZES} />
                <h3>Procurement & Deployment</h3>
                <p>
                  We oversee solar, storage, and EV charger projects from deal structuring
                  and RFP development through engineering, construction and commissioning –
                  prioritizing safety, performance, and compliance.
                </p>
              </div>

              <div className="service-card">
                <Image src="/photos/om.jpg" alt="Technician inspecting rooftop solar panels for maintenance" width={1200} height={1600} sizes={SERVICE_SIZES} />
                <h3>Operations & Maintenance</h3>
                <p>
                  Our technicians provide proactive maintenance and performance monitoring
                  for clean energy assets. We manage warranties, preventive care, and
                  troubleshooting to ensure your clean energy assets deliver lasting value.
                </p>
              </div>

              <div
                className="service-card service-card--link"
                role="link"
                tabIndex={0}
                aria-label="Green Infrastructure & Roof Stewardship: go to green roof maintenance"
                onClick={scrollToGreenRoof}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToGreenRoof();
                  }
                }}
              >
                <Image src="/photos/greenroof2.jpg" alt="Crew performing green roof maintenance on a green roof in DC" width={1600} height={1200} sizes={SERVICE_SIZES} />
                <h3>Green Infrastructure & Roof Stewardship</h3>
                <p>
                  We support long-term management of green infrastructure including green
                  roofs, bioretention systems, and other stormwater BMPs. Our stewardship
                  services protect your investment by maintaining system longevity and
                  regulatory compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO BREAK — Batteries */}
      <section id="photo-break" className="photo-break" aria-label="BESS visual">
        <div className="photo-break__bg-clip" aria-hidden="true">
          <div className="photo-break__bg" />
        </div>
        <div className="photo-break__sticky">
          <div className={`photo-break__overlay ${visibleBreak === "photo-break" ? "visible" : ""}`}>
            <button
              type="button"
              className="photo-break__button"
              onClick={() => setActiveModal("battery")}
            >
              <span className="photo-break__button-header">
                Massachusetts Property Owners
              </span>
              <span className="photo-break__button-sub">
                Learn how to earn passive income through a new state battery incentive
                program
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="page-section about">
        <div className="about-content">
          <div className="section-text">
            <h2>ABOUT</h2>
            <p>
              Lightbox is an energy and sustainability infrastructure deployment firm. We
              specialize in distributed energy resources, energy storage, and green
              infrastructure. Our services help clients achieve sustainability and resiliency
              goals while improving facility performance and saving money.
            </p>
            <p>
              Whether you are pursuing energy compliance, passive income from your land or
              roof, backup power, or simply a healthier bottom line for your building, we
              create customized solutions to meet the project&apos;s needs.
            </p>
          </div>
          <div className="about-image">
            <Image src="/photos/greenroof.jpg" alt="Green roofs in DC: vegetated roof and rooftop solar panels on a Washington, DC building" width={562} height={1000} sizes={"(max-width: 900px) 100vw, 30vw"} />
          </div>
        </div>
      </section>

      {/* PHOTO BREAK — Green Roof Maintenance */}
      <section
        id="green-roof-break"
        className="photo-break photo-break--green-roof"
        aria-label="Green roof maintenance visual"
      >
        <div className="photo-break__bg-clip" aria-hidden="true">
          <div className="photo-break__bg" />
        </div>
        <div className="photo-break__sticky">
          <div className={`photo-break__overlay ${visibleBreak === "green-roof-break" ? "visible" : ""}`}>
            <button
              type="button"
              className="photo-break__button"
              onClick={() => setActiveModal("greenRoof")}
            >
              <span className="photo-break__button-header">Green Roof Maintenance</span>
              <span className="photo-break__button-sub">
                Request a quote and site walk for your green roof
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="page-section projects">
        <div className="projects-content">
          <div className="section-text">
            <h2>PROJECTS</h2>

            {/* Project 1 */}
            <div className="project-block">
              <Image src="/photos/smartroof.jpg" alt="DC Department of General Services SmartRoof rooftop solar project team" width={1600} height={1200} sizes={PROJECT_SIZES} />
              <div className="project-details">
                <h3>
                  SmartRoof Program,<br />
                  Washington, DC Department of General Services
                </h3>
                <ul>
                  <li>
                    On-going multi-year program providing solar PV feasibility and
                    procurement support, system design, and owner&apos;s rep services
                    during construction.
                  </li>
                  <li>
                    Nation&apos;s first roof-based clean technology program with solar PV
                    and vegetated roofs.
                  </li>
                  <li>
                    Largest on-site municipal solar procurement in US history (~12MW on 50
                    sites).
                  </li>
                  <li>
                    1M square feet and counting in new vegetated green roof installations.
                  </li>
                </ul>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-block">
              <Image src="/photos/aacps.jpg" alt="Aerial view of an Anne Arundel County public school, site of a rooftop solar project" width={1240} height={616} sizes={PROJECT_SIZES} />
              <div className="project-details">
                <h3>Anne Arundel County Public Schools (Maryland)</h3>
                <ul>
                  <li>
                    Provided technical feasibility, financial planning, design, and
                    procurement services for school rooftop solar.
                  </li>
                  <li>
                    Portfolio currently in development with schools under construction in
                    2025.
                  </li>
                </ul>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-block">
              <Image src="/photos/wmata.jpg" alt="WMATA Metro station, part of the Washington Metro solar program" width={1600} height={1067} sizes={PROJECT_SIZES} />
              <div className="project-details">
                <h3>Solar Program, Washington Metro Transit Authority</h3>
                <ul>
                  <li>First PV deployment of its kind for a transportation authority.</li>
                  <li>
                    Enables solar potential across all WMATA assets- roofs, lots, and garages.
                  </li>
                  <li>~9MW of solar capacity planned across 9 parking lots.</li>
                  <li>Technical and financial analysis across MD, DC, and VA.</li>
                </ul>
              </div>
            </div>

            {/* Project 4 */}
            <div className="project-block">
              <Image src="/photos/whitehouse.jpg" alt="Aerial view of the White House and federal buildings in Washington, DC" width={1600} height={1054} sizes={PROJECT_SIZES} />
              <div className="project-details">
                <h3>
                  White House&apos;s Capital Solar Challenge, General Services Administration,
                  Washington, DC
                </h3>
                <ul>
                  <li>
                    Waterproofing and financial consulting increased solar potential by 1
                    MW.
                  </li>
                  <li>
                    Identified major cost reductions and strategies for PV systems and
                    SREC management.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="page-section contact">
        <div className="contact-content">
          {/* MAP COLUMN */}
          <div className="contact-map">
            <h3 className="map-title">Main Office:</h3>
            <p className="map-address">
              1701 Rhode Island Ave NW, Washington, DC 20036
            </p>
            <p className="map-phone">
              <a href="tel:+17712442855">(771) 244-2855</a>
            </p>
            <iframe
              title="Lightbox Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.0910722549893!2d-77.04133758784667!3d38.906711671604064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b7bf5a7137cb%3A0xbdbf45199db718b!2s1701%20Rhode%20Island%20Ave%20NW%2C%20Washington%2C%20DC%2020036!5e1!3m2!1sen!2sus!4v1753812603284!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          <div className="contact-form">
            <h2>CONTACT</h2>
            <p>
              Email us at <ProtectedEmail user="info" domain="lightboxenergy.com" /> or use
              the form below:
            </p>
            <form
              action="https://formspree.io/f/xgvdozdg"
              method="POST"
              onSubmit={() => setContactSubmitting(true)}
            >
              {/* honeypot — bots fill this, Formspree discards the submission */}
              <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required maxLength={100} />

              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required maxLength={254} />

              <label htmlFor="phone">Phone (optional)</label>
              <input type="text" id="phone" name="phone" maxLength={20} />

              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} required maxLength={2000}></textarea>

              <button type="submit" disabled={contactSubmitting}>
                {contactSubmitting ? "Sending…" : "Send"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MODAL: popup form for the active photo-break */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <button className="modal-close" onClick={closeModal} type="button">
              ×
            </button>
            <h2>{modal.title}</h2>
            <form
              action="https://formspree.io/f/xgvdozdg"
              method="POST"
              className="modal-form"
              onSubmit={() => setModalSubmitting(true)}
            >
              {/* honeypot — bots fill this, Formspree discards the submission */}
              <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="inquiry" value={modal.inquiry} />
              <input type="hidden" name="_subject" value={`Website inquiry: ${modal.inquiry}`} />

              <label>Name</label>
              <input type="text" name="name" required maxLength={100} />

              <label>Email</label>
              <input type="email" name="email" required maxLength={254} />

              <label>Phone (optional)</label>
              <input type="text" name="phone" maxLength={20} />

              <label>Site Address{modal.siteAddressRequired ? "" : " (optional)"}</label>
              <input
                type="text"
                name="site_address"
                required={modal.siteAddressRequired}
                maxLength={200}
              />

              <label>Message</label>
              <textarea name="message" rows={4} required maxLength={2000}></textarea>

              <button type="submit" className="modal-submit" disabled={modalSubmitting}>
                {modalSubmitting ? "Sending…" : "Send"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
