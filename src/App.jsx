import React, { useEffect } from 'react';
import './index.css';
import initInteractions from './initInteractions.js';

export default function App() {
  useEffect(() => {
    return initInteractions();
  }, []);

  return (
    <>
      
    <nav id="nav">
      <div className="wrap">
        <div className="logo">Shilpi <span>Sharma</span></div>
        <div className="nav-right">
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#featured">Featured</a>
            <a href="#compare">Plan → Render</a>
            <a href="#gallery">Projects</a>
            <a href="#technical">Drawings</a>
            <a href="#skills">Skills</a>
            <a href="#estimate">Estimate</a>
            <a href="#contact">Contact</a>
          </div>
          <button
            className="theme-toggle"
            id="themeToggle"
            title="Toggle dark mode"
            aria-label="Toggle dark mode"
          >
            <svg
              className="icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                stroke-linecap="round"
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
              />
            </svg>
            <svg
              className="icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
          <button
            className="hamburger"
            id="hamburger"
            aria-label="Open menu"
            aria-expanded="false"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>

    {/*  MOBILE MENU  */}
    <div className="mobile-menu" id="mobileMenu" aria-hidden="true">
      <button className="mobile-close" id="mobileClose" aria-label="Close menu">
        ×
      </button>
      <a href="#about">About</a>
      <a href="#featured">Featured</a>
      <a href="#compare">Plan → Render</a>
      <a href="#gallery">Projects</a>
      <a href="#technical">Drawings</a>
      <a href="#skills">Skills</a>
      <a href="#estimate">Estimate</a>
      <a href="#contact">Contact</a>
    </div>

    {/*  HERO — Editorial  */}
    <section className="hero" id="heroSection">
      <div className="hero-watermark" aria-hidden="true">INTERIORS</div>
      <div className="hero-stage">
        <div className="hero-eyebrow">
          <span>Interior Designer · Lucknow</span>
        </div>
        <div className="hero-headline">
          <h1>
            <span className="h1-line">Spaces that feel</span>
            <span className="h1-line"><em>quietly considered.</em></span>
          </h1>
        </div>
        <div className="hero-composition">
          <div className="hero-frame">
            <div className="hero-frame-inner">
              <img
                src="master-bedroom-fluted-wood-vray-render.webp"
                alt="Master bedroom with fluted teak panels and upholstered headboard — V-Ray render by Shilpi Sharma"
              />
            </div>
            <span className="hero-img-tag">V-Ray · Master Bedroom</span>
          </div>
          <div className="hero-aside">
            <p className="lede">
              I design interiors that feel personal, proportioned, and built to
              last — from hand sketches through photoreal 3D renders. Based in
              Lucknow, working with clients across India.
            </p>
            <div className="cta-row">
              <a className="btn" href="#featured">View Work →</a>
              <a className="btn ghost" href="#contact">Book Free Consultation</a>
            </div>
          </div>
        </div>
        <div className="hero-marquee">
          <span>Residential</span>
          <span>Commercial</span>
          <span>AutoCAD</span>
          <span>SketchUp</span>
          <span>3ds Max</span>
          <span>V-Ray</span>
          <span>Revit</span>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="hero-scroll-line"></div>
      </div>
    </section>

    {/*  SERVICES  */}
    <section id="services">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Capabilities</span>
          <h2>What I <em>offer.</em></h2>
        </div>

        <div className="services-grid">
          <div className="svc-card reveal">
            <div className="svc-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9.5L12 3l9 6.5"/>
                <path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"/>
              </svg>
            </div>
            <h3>Residential Interior Design</h3>
            <p>
              End-to-end design for homes, apartments, and individual rooms — space
              planning, material selection, CAD drawings, and photoreal renders so you
              see the result before construction begins.
            </p>
            <ul className="svc-tags">
              <li>Bedrooms</li>
              <li>Kitchens</li>
              <li>Bathrooms</li>
              <li>Living Rooms</li>
              <li>Full Homes</li>
            </ul>
          </div>

          <div className="svc-card reveal">
            <div className="svc-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>3D Visualisation &amp; Rendering</h3>
            <p>
              Photoreal V-Ray renders and walkthroughs from your existing plans or brief.
              Available as a standalone service for architects, designers, or clients
              anywhere in India.
            </p>
            <ul className="svc-tags">
              <li>V-Ray Renders</li>
              <li>3ds Max Modelling</li>
              <li>SketchUp</li>
              <li>Walkthrough Animations</li>
            </ul>
          </div>

          <div className="svc-card reveal">
            <div className="svc-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="7" width="18" height="14" rx="1"/>
                <path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>
                <line x1="12" y1="12" x2="12" y2="16"/>
                <line x1="10" y1="14" x2="14" y2="14"/>
              </svg>
            </div>
            <h3>Commercial &amp; Institutional Design</h3>
            <p>
              Cafés, showrooms, offices, clinics, and retail spaces — full design sets
              including CAD plans, elevations, and presentation renders.
            </p>
            <ul className="svc-tags">
              <li>Cafés &amp; Restaurants</li>
              <li>Showrooms</li>
              <li>Offices</li>
              <li>Institutional Spaces</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/*  ABOUT — Editorial Storytelling  */}
    <section id="about">
      <div className="about-watermark" aria-hidden="true">ABOUT</div>
      <div className="wrap">
        {/*  Eyebrow  */}
        <div className="about-eyebrow reveal">
          <span>About the Designer</span>
        </div>

        {/*  Oversized pull quote  */}
        <h2 className="about-pullquote reveal">
          Designing rooms the way people <em>actually live</em> in them.
        </h2>

        {/*  Asymmetric composition  */}
        <div className="about-composition">
          <div className="about-img reveal">
            <div className="about-img-inner">
              <img
                src="bedroom-blue-marble-vray-render.webp"
                alt="Bedroom with blue marble accent wall — V-Ray render by Shilpi Sharma"
              />
            </div>
            <span className="about-img-label">V-Ray · Residential Render</span>
          </div>

          <div className="about-text reveal">
            <p>
              I'm an
              <strong>interior designer based in Lucknow, Uttar Pradesh</strong
              >, a recent M.Voc graduate in
              Interior Design from Mangalayatan University (2024–2026). I'm available for
              full-time roles as well as freelance residential and commercial projects.
            </p>
            <p>
              My process starts on paper — I still prefer manual drafting for
              residential and commercial layouts — and moves through CAD
              documentation in <strong>AutoCAD</strong>, 3D modelling in
              <strong>SketchUp and 3ds Max</strong>, and photoreal rendering in
              <strong>V-Ray</strong>. I also work in Revit. I care most about
              material palettes, proportion, and how a space is lit.
            </p>
            <p>
              I take on in-person interior design work across
              <strong>Lucknow</strong> — homes, kitchens, bathrooms, retail and
              commercial spaces — and remote 3D visualisation, rendering and
              drafting work for clients anywhere in <strong>India</strong>.
            </p>
            <div className="about-signature">— Shilpi Sharma</div>
            <div className="stats">
              <div className="stat">
                <div className="num">50+</div>
                <div className="lbl">Drawings &amp; Renders</div>
              </div>
              <div className="stat">
                <div className="num">5</div>
                <div className="lbl">3D &amp; CAD Tools</div>
              </div>
              <div className="stat">
                <div className="num">Available</div>
                <div className="lbl">For Projects &amp; Roles</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  PROCESS — Architectural Timeline  */}
    <section id="process">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">How I Work</span>
          <h2>From first sketch to <em>final walkthrough.</em></h2>
          <p>
            Every project passes through these five stages — each image below is
            real output from my own work.
          </p>
          <p style={{"fontSize":"0.88rem","color":"var(--muted)","marginTop":"0.5rem","fontStyle":"italic"}}>
            <strong>What is an interior design process?</strong> A structured interior design process turns vague ideas into precise, buildable spaces. It moves from hand sketches and client briefs through technical CAD drafting, 3D modelling, photoreal rendering, and finally client presentation — ensuring every decision about layout, material, and lighting is intentional and documented.
          </p>
        </div>

        <div className="process-timeline">
          <div className="proc-step reveal">
            <div className="proc-content">
              <span className="proc-num">01</span>
              <h4>Sketch</h4>
              <p>
                Hand drawings and one-point perspectives to test the feel of a
                space fast — before any software opens.
              </p>
            </div>
            <div className="proc-visual">
              <div className="proc-img">
                <img
                  src="bedroom-one-point-perspective.webp"
                  alt="Hand perspective sketch"
                  loading="lazy"
                />
              </div>
              <span className="proc-img-tag">Hand Drawing</span>
            </div>
          </div>

          <div className="proc-step reveal">
            <div className="proc-content">
              <span className="proc-num">02</span>
              <h4>Plan</h4>
              <p>
                Accurate floor plans, layouts and elevations drafted in AutoCAD
                with precise dimensions and annotations.
              </p>
            </div>
            <div className="proc-visual">
              <div className="proc-img">
                <img
                  src="house-layout.webp"
                  alt="AutoCAD floor plan"
                  loading="lazy"
                />
              </div>
              <span className="proc-img-tag">AutoCAD</span>
            </div>
          </div>

          <div className="proc-step reveal">
            <div className="proc-content">
              <span className="proc-num">03</span>
              <h4>3D Model</h4>
              <p>
                Full interior modelled in SketchUp or 3ds Max with real
                materials, textures and spatial proportions.
              </p>
            </div>
            <div className="proc-visual">
              <div className="proc-img">
                <img
                  src="living-max.webp"
                  alt="3ds Max viewport"
                  loading="lazy"
                />
              </div>
              <span className="proc-img-tag">3ds Max</span>
            </div>
          </div>

          <div className="proc-step reveal">
            <div className="proc-content">
              <span className="proc-num">04</span>
              <h4>Render</h4>
              <p>
                Photoreal V-Ray output with lighting, materials and
                post-production — indistinguishable from photography.
              </p>
            </div>
            <div className="proc-visual">
              <div className="proc-img">
                <img
                  src="master-bedroom-fluted-wood-vray-render.webp"
                  alt="V-Ray render"
                  loading="lazy"
                />
              </div>
              <span className="proc-img-tag">V-Ray</span>
            </div>
          </div>

          <div className="proc-step reveal">
            <div className="proc-content">
              <span className="proc-num">05</span>
              <h4>Walkthrough</h4>
              <p>
                Camera-path studies and client-ready presentation visuals that
                bring the design to life.
              </p>
            </div>
            <div className="proc-visual">
              <div className="proc-img">
                <img
                  src="cafe-chi-tha-visto-vray-render.webp"
                  alt="Commercial interior walkthrough"
                  loading="lazy"
                />
              </div>
              <span className="proc-img-tag">V-Ray · Presentation</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  WHAT CLIENTS SAY  */}
    <section id="clients-say">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Testimonials</span>
          <h2>What <em>clients</em> say.</h2>
        </div>

        <div className="testimonial-grid">
          {/* PLACEHOLDER - replace with real testimonial */}
          <div className="t-card reveal">
            <div className="t-quote-mark" aria-hidden="true">"</div>
            <p className="t-quote">
              Shilpi understood exactly what we wanted for our home — the 3D renders she shared
              before work began gave us complete confidence. The final result exceeded our
              expectations.
            </p>
            <div className="t-author">
              <strong>Priya Mehta</strong>
              <span>Residential Client, Lucknow</span>
            </div>
          </div>

          {/* PLACEHOLDER - replace with real testimonial */}
          <div className="t-card reveal">
            <div className="t-quote-mark" aria-hidden="true">"</div>
            <p className="t-quote">
              The level of detail in the plans and renders was impressive. She was responsive,
              professional, and delivered on time. Would highly recommend for any interior project.
            </p>
            <div className="t-author">
              <strong>Rahul Srivastava</strong>
              <span>Commercial Client, Lucknow</span>
            </div>
          </div>

          {/* PLACEHOLDER - replace with real testimonial */}
          <div className="t-card reveal">
            <div className="t-quote-mark" aria-hidden="true">"</div>
            <p className="t-quote">
              We hired Shilpi for our café concept and her V-Ray renders helped us visualise
              the space perfectly before construction. A truly talented designer.
            </p>
            <div className="t-author">
              <strong>Ananya Singh</strong>
              <span>Café Project, Lucknow</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  FEATURED — Editorial Showcase  */}
    <section id="featured">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Featured Renders</span>
          <h2>A selection of <em>photoreal interiors.</em></h2>
          <p>
            Residential and commercial interiors modelled and rendered during my
            programme. Click any image to enlarge.
          </p>
          <p style={{"fontSize":"0.88rem","color":"var(--muted)","marginTop":"0.5rem","fontStyle":"italic"}}>
            <strong>What is photoreal 3D rendering?</strong> Photoreal rendering uses software like V-Ray to simulate real-world lighting, materials, and camera optics — producing images nearly indistinguishable from photography. It allows clients to see exactly how their space will look before construction begins, down to the grain of the wood and the fall of natural light.
          </p>
        </div>

        <div className="featured-grid">
          <div
            className="tile t-lg reveal"
            data-lightbox="master-bedroom-fluted-wood-vray-render.jpeg"
            data-title="The Fluted Retreat · Master Bedroom"
          >
            <img
              src="master-bedroom-fluted-wood-vray-render.webp"
              alt="Master bedroom with fluted wood and upholstered headboard"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Master Bedroom</div>
              <h3>The Fluted Retreat</h3>
              <p>
                Warm teak fluting, tailored linen headboard, globe chandelier —
                a calming master suite.
              </p>
            </div>
          </div>
          <div
            className="tile t-md reveal"
            data-lightbox="bathroom-render-view.png"
            data-title="Warm Stone Bathroom · V-Ray Render"
          >
            <img
              src="bathroom-render-view.webp"
              alt="Warm stone bathroom with walk-in shower and terrazzo wall"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Bathroom</div>
              <h3>Warm Stone Bathroom</h3>
              <p>
                Terrazzo wall, walnut vanity, and a walk-in rain shower in a
                warm, low-lit palette.
              </p>
            </div>
          </div>
          <div
            className="tile t-sm reveal"
            data-lightbox="bedroom-sage-arches-vray-render.jpeg"
            data-title="Arches in Sage · Guest Bedroom"
          >
            <img
              src="bedroom-sage-arches-vray-render.webp"
              alt="Bedroom with sage arches feature wall"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Bedroom</div>
              <h3>Arches in Sage</h3>
            </div>
          </div>
          <div
            className="tile t-sm reveal"
            data-lightbox="bedroom-blue-marble-vray-render.jpeg"
            data-title="Marble &amp; Teak Bedroom"
          >
            <img
              src="bedroom-blue-marble-vray-render.webp"
              alt="Bedroom with blue marble accent wall"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Bedroom</div>
              <h3>Marble &amp; Teak</h3>
            </div>
          </div>
          <div
            className="tile t-sm reveal"
            data-lightbox="open-kitchen-lattice-vray-render.jpeg"
            data-title="Open Kitchen · Lattice Divider"
          >
            <img
              src="open-kitchen-lattice-vray-render.webp"
              alt="Open kitchen with lattice divider"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Kitchen</div>
              <h3>Open Kitchen</h3>
            </div>
          </div>
          <div
            className="tile t-wide reveal"
            data-lightbox="cafe-chi-tha-visto-vray-render.jpeg"
            data-title="Chi Tha Visto — Café Concept"
          >
            <img
              src="cafe-chi-tha-visto-vray-render.webp"
              alt="Café with arched windows and blue velvet seating"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Commercial · Café</div>
              <h3>Chi Tha Visto — Café</h3>
              <p>
                Arched glazing, brass-tone perforated screen, deep-navy
                banquettes.
              </p>
            </div>
          </div>
          <div
            className="tile t-tall reveal"
            data-lightbox="render-living.png"
            data-title="Classical Living Room · 3ds Max + V-Ray"
          >
            <img
              src="render-living.webp"
              alt="Classical blue living room with molding and framed art"
              loading="lazy"
            />
            <div className="meta">
              <div className="tag">Residential · Living Room</div>
              <h3>Classical Living Room</h3>
              <p>
                Wall moulding, framed gallery, brass chandelier, tonal neutral
                sofa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  BEFORE / AFTER COMPARE  */}
    <section id="compare">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Plan &rarr; Render</span>
          <h2>The same space, twice.</h2>
          <p>
            Drag the slider to reveal the finished render beneath my original
            CAD plan. A quick way to see how a line drawing becomes a built
            space.
          </p>
        </div>
        <div className="ba-grid">
          <div className="ba-item reveal">
            <h4>Warm Stone Bathroom</h4>
            <p className="ba-desc">
              From a 2D bathroom floor plan to a V-Ray render with terrazzo,
              walnut and warm downlighting.
            </p>
            <div className="ba" data-ba>
              <img
                className="ba-before"
                src="bathroom-floor-plan.webp"
                alt="Bathroom floor plan"
                loading="lazy"
              />
              <img
                className="ba-after"
                src="bathroom-render-view.webp"
                alt="Bathroom render"
                loading="lazy"
              />
              <span className="ba-tag left">CAD Plan</span>
              <span className="ba-tag right">V-Ray Render</span>
              <span className="ba-hint">← Drag to compare →</span>
              <span className="ba-handle"></span>
              <span className="ba-knob"></span>
            </div>
          </div>

          <div className="ba-item reveal">
            <h4>Modern Master Bedroom</h4>
            <p className="ba-desc">
              Bedroom layout drafted in AutoCAD, then built and rendered as the
              Fluted Retreat.
            </p>
            <div className="ba" data-ba>
              <img
                className="ba-before"
                src="bedroom-layout-autocad.webp"
                alt="Bedroom layout plan"
                loading="lazy"
              />
              <img
                className="ba-after"
                src="master-bedroom-fluted-wood-vray-render.webp"
                alt="Bedroom render"
                loading="lazy"
              />
              <span className="ba-tag left">CAD Plan</span>
              <span className="ba-tag right">V-Ray Render</span>
              <span className="ba-hint">← Drag to compare →</span>
              <span className="ba-handle"></span>
              <span className="ba-knob"></span>
            </div>
          </div>

          <div className="ba-item reveal">
            <h4>Open Modular Kitchen</h4>
            <p className="ba-desc">
              Kitchen plan next to its finished render — two-tone cabinetry,
              breakfast counter, garden view.
            </p>
            <div className="ba" data-ba>
              <img
                className="ba-before"
                src="kitchen-layout.webp"
                alt="Kitchen floor plan"
                loading="lazy"
              />
              <img
                className="ba-after"
                src="open-kitchen-lattice-vray-render.webp"
                alt="Kitchen render"
                loading="lazy"
              />
              <span className="ba-tag left">CAD Plan</span>
              <span className="ba-tag right">V-Ray Render</span>
              <span className="ba-hint">← Drag to compare →</span>
              <span className="ba-handle"></span>
              <span className="ba-knob"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  FULL GALLERY  */}
    <section id="gallery">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Full Project Gallery</span>
          <h2>More interiors &amp; 3D studies.</h2>
          <p>
            Filter by project type. All images are my own work produced in
            SketchUp, 3ds Max, and V-Ray.
          </p>
          <p style={{"fontSize":"0.88rem","color":"var(--muted)","marginTop":"0.5rem","fontStyle":"italic"}}>
            <strong>What goes into an interior design portfolio?</strong> A strong interior design portfolio showcases both the final result and the thinking behind it. Below you'll find a mix of residential and commercial projects — bedrooms, kitchens, living rooms, bathrooms, cafés, and exteriors — each demonstrating the journey from concept to photoreal render.
          </p>
        </div>

        <div className="filters reveal">
          <button className="filter active" data-filter="all">All</button>
          <button className="filter" data-filter="bedroom">Bedrooms</button>
          <button className="filter" data-filter="living">Living Rooms</button>
          <button className="filter" data-filter="kitchen">Kitchens</button>
          <button className="filter" data-filter="bathroom">Bathrooms</button>
          <button className="filter" data-filter="commercial">Commercial</button>
          <button className="filter" data-filter="architecture">
            Architecture
          </button>
        </div>

        <div className="filters reveal" style={{"marginTop":"-1.5rem"}}>
          <button className="filter active" data-filter-render="all">All Render Types</button>
          <button className="filter" data-filter-render="vray">V-Ray Renders</button>
          <button className="filter" data-filter-render="model">3D Models</button>
          <button className="filter" data-filter-render="drawing">Drawings &amp; Plans</button>
        </div>

        <div className="gallery-grid" id="galleryGrid">
          {/*  BEDROOMS  */}
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="master-bedroom-fluted-wood-vray-render.jpeg"
            data-title="Master Bedroom · The Fluted Retreat"
          >
            <img
              src="master-bedroom-fluted-wood-vray-render.webp"
              alt="Fluted wood master bedroom"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>The Fluted Retreat
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="bedroom-sage-arches-vray-render.jpeg"
            data-title="Sage Arches Guest Bedroom"
          >
            <img
              src="bedroom-sage-arches-vray-render.webp"
              loading="lazy"
              alt="Sage arches bedroom"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Arches in Sage
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="bedroom-blue-marble-vray-render.jpeg"
            data-title="Marble &amp; Teak Bedroom"
          >
            <img
              src="bedroom-blue-marble-vray-render.webp"
              alt="Marble accent bedroom"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Marble &amp; Teak
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="bedroom.png"
            data-title="Master Suite · SketchUp Concept"
          >
            <img
              src="bedroom.webp"
              loading="lazy"
              alt="Master suite with orange sofa and bed"
            />
            <div className="cap">
              <span className="tag">Bedroom · SketchUp</span>Master Suite Concept
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="bedroom-1.png"
            data-title="Bedroom &amp; Lounge Combination"
          >
            <img
              src="bedroom-1.webp"
              loading="lazy"
              alt="Bedroom with lounge area"
            />
            <div className="cap">
              <span className="tag">Bedroom · SketchUp</span>Bedroom &amp; Lounge
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="bedroom-living.png"
            data-title="Bedroom Suite with Living Area"
          >
            <img
              src="bedroom-living.webp"
              loading="lazy"
              alt="Bedroom suite with living"
            />
            <div className="cap">
              <span className="tag">Bedroom · SketchUp</span>Suite with Lounge
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="charcoal-bedroom-lounge-render.webp"
            data-title="Charcoal Suite · Bedroom &amp; Study"
          >
            <img
              src="charcoal-bedroom-lounge-render.webp"
              loading="lazy"
              alt="Charcoal bedroom with accent lounge chairs and study desk"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Charcoal Suite
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="charcoal-bedroom-top-plan-render.webp"
            data-title="Charcoal Suite · Top-Down Plan View"
          >
            <img
              src="charcoal-bedroom-top-plan-render.webp"
              loading="lazy"
              alt="Top-down rendered layout of charcoal bedroom suite"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Bedroom Top View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="neoclassical-panelled-bedroom-render.webp"
            data-title="Neo-Classical Panelled Master Bedroom"
          >
            <img
              src="neoclassical-panelled-bedroom-render.webp"
              loading="lazy"
              alt="Neo-classical panelled master bedroom with botanical artwork"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Neo-Classical Suite
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="terracotta-suite-bedroom-lounge-render.webp"
            data-title="Master Suite &amp; Terracotta Lounge · V-Ray"
          >
            <img
              src="terracotta-suite-bedroom-lounge-render.webp"
              loading="lazy"
              alt="Rendered bedroom suite with terracotta lounge sofa and timber screen"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Suite &amp; Lounge · V-Ray
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="warm-minimal-bedroom-bay-seat.webp"
            data-title="Minimalist Warm Suite with Bay Window Seat"
          >
            <img
              src="warm-minimal-bedroom-bay-seat.webp"
              loading="lazy"
              alt="Minimalist warm bedroom with arched bay window seat and cove ceiling"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Minimalist Bay Suite
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="sage-study-bedroom-window-seat.webp"
            data-title="Sage Bedroom · Bay Seat &amp; Study Desk"
          >
            <img
              src="sage-study-bedroom-window-seat.webp"
              loading="lazy"
              alt="Sage bedroom with upholstered bay window seat, wardrobe and study desk"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Sage Bay Seat &amp; Study
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="sage-study-bedroom-vanity-tv.webp"
            data-title="Sage Bedroom · Floating TV &amp; Vanity Mirror"
          >
            <img
              src="sage-study-bedroom-vanity-tv.webp"
              loading="lazy"
              alt="Sage bedroom wall with floating TV console, backlit arched mirror and desk"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Sage Vanity &amp; Study
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="sage-study-bedroom-curtain-view.webp"
            data-title="Sage Bedroom · Window Seating &amp; Storage"
          >
            <img
              src="sage-study-bedroom-curtain-view.webp"
              loading="lazy"
              alt="Sage bedroom window seating with olive curtains and built-in drawers"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Sage Window Storage
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="sage-study-bedroom-open-wardrobe.webp"
            data-title="Sage Bedroom · Open Wardrobe Detail"
          >
            <img
              src="sage-study-bedroom-open-wardrobe.webp"
              loading="lazy"
              alt="Sage bedroom open wardrobe shelving next to window seat"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Sage Open Wardrobe
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="sage-wave-cove-master-bedroom.webp"
            data-title="Sage &amp; Walnut Master Bedroom · Wave Cove Light"
          >
            <img
              src="sage-wave-cove-master-bedroom.webp"
              loading="lazy"
              alt="Master bedroom with sage wardrobe and warm wave accent lighting"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Wave Cove Bedroom
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="olive-bedroom-glass-wardrobe.webp"
            data-title="Olive Accent Bedroom · Fluted Glass Wardrobe"
          >
            <img
              src="olive-bedroom-glass-wardrobe.webp"
              loading="lazy"
              alt="Olive-green accent bedroom with timber doors and glass-front wardrobe"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Olive Accent Suite
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="olive-bedroom-curved-ceiling.webp"
            data-title="Olive Accent Bedroom · Curved Cove Ceiling"
          >
            <img
              src="olive-bedroom-curved-ceiling.webp"
              loading="lazy"
              alt="Olive bedroom featuring curved cove ceiling and wardrobe elevation"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Olive Curved Cove
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="olive-bedroom-gallery-wall.webp"
            data-title="Olive Accent Bedroom · Gallery Headboard Wall"
          >
            <img
              src="olive-bedroom-gallery-wall.webp"
              loading="lazy"
              alt="Front view of olive accent bedroom with framed gallery wall"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Olive Gallery Wall
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="olive-bedroom-lit-wardrobe-tv.webp"
            data-title="Olive Suite · Illuminated Glass Wardrobe &amp; TV"
          >
            <img
              src="olive-bedroom-lit-wardrobe-tv.webp"
              loading="lazy"
              alt="Backlit glass wardrobe and floating TV unit in olive suite"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Illuminated Wardrobe
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="blush-taupe-bedroom-front.webp"
            data-title="Blush Taupe Master Bedroom · Full-Height Wardrobe"
          >
            <img
              src="blush-taupe-bedroom-front.webp"
              loading="lazy"
              alt="Blush taupe upholstered headboard bedroom with full-height wardrobe"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Blush Taupe Suite
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="blush-taupe-bedroom-side-view.webp"
            data-title="Blush Taupe Master Bedroom · Wardrobe &amp; Vanity"
          >
            <img
              src="blush-taupe-bedroom-side-view.webp"
              loading="lazy"
              alt="Side view of blush taupe bedroom showing wardrobe and mirror"
            />
            <div className="cap">
              <span className="tag">Bedroom · V-Ray</span>Taupe Suite · Side View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bedroom"
            data-lightbox="curved-walnut-cream-wardrobe.webp"
            data-title="Curved Walnut &amp; Cream Wardrobe Unit"
          >
            <img
              src="curved-walnut-cream-wardrobe.webp"
              loading="lazy"
              alt="Custom wardrobe unit with curved walnut corner and backlit display niche"
            />
            <div className="cap">
              <span className="tag">Joinery · V-Ray</span>Curved Wardrobe Unit
            </div>
          </div>

          {/*  LIVING  */}
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="render-living.png"
            data-title="Classical Living Room · Rendered"
          >
            <img
              src="render-living.webp"
              loading="lazy"
              alt="Classical navy living room"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Classical Living Room
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="living-max.png"
            data-title="Living Room · 3ds Max Viewport"
          >
            <img
              src="living-max.webp"
              loading="lazy"
              alt="Living room in 3ds Max"
            />
            <div className="cap">
              <span className="tag">Living · 3ds Max</span>Before Render
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="living-room.png"
            data-title="Contemporary Living · SketchUp"
          >
            <img
              src="living-room.webp"
              loading="lazy"
              alt="Living room with TV unit and chandelier"
            />
            <div className="cap">
              <span className="tag">Living · SketchUp</span>Contemporary Living
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="living-tv-unit.png"
            data-title="Living Room with Feature TV Wall"
          >
            <img
              src="living-tv-unit.webp"
              loading="lazy"
              alt="Living room TV unit"
            />
            <div className="cap">
              <span className="tag">Living · SketchUp</span>Feature TV Wall
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="living.png"
            data-title="Living Room Concept"
          >
            <img src="living.webp" loading="lazy" alt="Living room concept" />
            <div className="cap">
              <span className="tag">Living · SketchUp</span>Living Concept
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="living-room-ceiling.png"
            data-title="Decorative False Ceiling Detail"
          >
            <img
              src="living-room-ceiling.webp"
              loading="lazy"
              alt="Decorative false ceiling"
            />
            <div className="cap">
              <span className="tag">Ceiling · SketchUp</span>False Ceiling Detail
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="warm-travertine-foyer-console.webp"
            data-title="Foyer Lobby · Backlit Console &amp; Sconces"
          >
            <img
              src="warm-travertine-foyer-console.webp"
              loading="lazy"
              alt="Foyer console with warm backlit vertical panels and wall sconces"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Backlit Foyer Console
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="charcoal-corridor-chandelier-foyer.webp"
            data-title="Charcoal Textured Foyer &amp; Crystal Chandelier"
          >
            <img
              src="charcoal-corridor-chandelier-foyer.webp"
              loading="lazy"
              alt="Dark textured corridor foyer with chandelier and patterned tile rug"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Charcoal Foyer
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="crescent-console-foyer-entry.webp"
            data-title="Entry Foyer · Crescent Console &amp; Artwork"
          >
            <img
              src="crescent-console-foyer-entry.webp"
              loading="lazy"
              alt="Entry foyer with sculptural crescent console and framed artwork"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Crescent Foyer
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="curved-floating-tv-vanity-unit.webp"
            data-title="Floating Fluted TV Console &amp; Illuminated Mirror"
          >
            <img
              src="curved-floating-tv-vanity-unit.webp"
              loading="lazy"
              alt="Floating fluted TV console paired with backlit vanity mirror"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Fluted TV &amp; Vanity
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="open-plan-terracotta-jaali-living.webp"
            data-title="Open-Plan Living &amp; Terracotta Jaali Partition"
          >
            <img
              src="open-plan-terracotta-jaali-living.webp"
              loading="lazy"
              alt="Open-plan living room and kitchen separated by terracotta jaali screen"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Jaali Partition Living
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="curved-boucle-sofa-arch-wall.webp"
            data-title="Lounge Seating · Backlit Arch Accent Wall"
          >
            <img
              src="curved-boucle-sofa-arch-wall.webp"
              loading="lazy"
              alt="Curved bouclé sofa against warm backlit arch panels"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Arch Wall Lounge
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="open-kitchen-living-full-elevation.webp"
            data-title="Open Kitchen &amp; Lounge · Full Elevation"
          >
            <img
              src="open-kitchen-living-full-elevation.webp"
              loading="lazy"
              alt="Full elevation of open kitchen and curved lounge seating"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Open Plan Elevation
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="dining-to-lounge-jaali-view.webp"
            data-title="Dining &amp; Living Vista Through Terracotta Screen"
          >
            <img
              src="dining-to-lounge-jaali-view.webp"
              loading="lazy"
              alt="Dining room looking toward lounge and kitchen past terracotta screen"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Dining to Lounge Vista
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="warm-arch-dining-nook.webp"
            data-title="Dining Area · Warm Backlit Arch Panels"
          >
            <img
              src="warm-arch-dining-nook.webp"
              loading="lazy"
              alt="Dining table framed by backlit arch panelling and timber doors"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Warm Arch Dining
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="neutral-arch-dining-front.webp"
            data-title="Dining Room · Minimalist Arched Wall"
          >
            <img
              src="neutral-arch-dining-front.webp"
              loading="lazy"
              alt="Neutral daylight view of dining room with arched wall panelling"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Neutral Arch Dining
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="neutral-open-plan-living-kitchen.webp"
            data-title="Open Living &amp; Kitchen · Neutral Daylight Palette"
          >
            <img
              src="neutral-open-plan-living-kitchen.webp"
              loading="lazy"
              alt="Daylight open-plan living and kitchen render in neutral tones"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Neutral Open Plan
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="neutral-boucle-lounge-jaali.webp"
            data-title="Bouclé Lounge &amp; Perforated Screen · Daylight"
          >
            <img
              src="neutral-boucle-lounge-jaali.webp"
              loading="lazy"
              alt="Daylight lounge with curved bouclé sofa and terracotta screen"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Daylight Lounge
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="neutral-dining-perspective.webp"
            data-title="Dining Table · Side Perspective"
          >
            <img
              src="neutral-dining-perspective.webp"
              loading="lazy"
              alt="Angled perspective of minimalist dining room"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Dining Perspective
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="open-plan-sketchup-wide-model.webp"
            data-title="Open Living &amp; Kitchen · SketchUp 3D Model"
          >
            <img
              src="open-plan-sketchup-wide-model.webp"
              loading="lazy"
              alt="SketchUp 3D model of open living and kitchen before rendering"
            />
            <div className="cap">
              <span className="tag">Living · SketchUp</span>Open Plan · SketchUp
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="open-plan-sketchup-angle-model.webp"
            data-title="Open Living &amp; Utility · SketchUp Model"
          >
            <img
              src="open-plan-sketchup-angle-model.webp"
              loading="lazy"
              alt="SketchUp 3D viewport of living area and terracotta partition"
            />
            <div className="cap">
              <span className="tag">Living · SketchUp</span>Living &amp; Jaali · Model
            </div>
          </div>
          <div
            className="g-item"
            data-cat="living"
            data-lightbox="marble-brass-pooja-mandir-render.webp"
            data-title="Ornate Marble &amp; Brass Pooja Mandir"
          >
            <img
              src="marble-brass-pooja-mandir-render.webp"
              loading="lazy"
              alt="Photorealistic pooja mandir render with marble backdrop and brass accents"
            />
            <div className="cap">
              <span className="tag">Living · V-Ray</span>Pooja Mandir Render
            </div>
          </div>

          {/*  KITCHENS  */}
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="open-kitchen-lattice-vray-render.jpeg"
            data-title="Open Kitchen · Lattice Divider"
          >
            <img
              src="open-kitchen-lattice-vray-render.webp"
              loading="lazy"
              alt="Open kitchen"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Open Kitchen
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="modular-kitchen.png"
            data-title="Modular Kitchen · Garden View"
          >
            <img
              src="modular-kitchen.webp"
              loading="lazy"
              alt="Modular kitchen with garden view"
            />
            <div className="cap">
              <span className="tag">Kitchen · SketchUp</span>Modular with Garden
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="modular-kitchen-breakfast-counter.png"
            data-title="Modular Kitchen · Breakfast Counter"
          >
            <img
              src="modular-kitchen-breakfast-counter.webp"
              loading="lazy"
              alt="Modular kitchen breakfast counter"
            />
            <div className="cap">
              <span className="tag">Kitchen · SketchUp</span>Breakfast Counter View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="kitchen-with-dinning-area.png"
            data-title="Kitchen &amp; Dining Open Plan"
          >
            <img
              src="kitchen-with-dinning-area.webp"
              loading="lazy"
              alt="Kitchen and dining area"
            />
            <div className="cap">
              <span className="tag">Kitchen · SketchUp</span>Kitchen &amp; Dining
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="sketchup-kitchen-process-model.jpeg"
            data-title="Kitchen · SketchUp Working Model"
          >
            <img
              src="sketchup-kitchen-process-model.webp"
              loading="lazy"
              alt="SketchUp kitchen model"
            />
            <div className="cap">
              <span className="tag">Kitchen · SketchUp</span>Process Shot
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="slate-blue-island-kitchen-render.webp"
            data-title="Slate Blue Island Kitchen · V-Ray"
          >
            <img
              src="slate-blue-island-kitchen-render.webp"
              loading="lazy"
              alt="Slate blue modular kitchen with central island and backlit shelves"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Slate Blue Island Kitchen
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="olive-green-island-kitchen-render.webp"
            data-title="Olive Green &amp; Glass-Display Island Kitchen"
          >
            <img
              src="olive-green-island-kitchen-render.webp"
              loading="lazy"
              alt="Olive green modular kitchen with dark marble island and glass cabinetry"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Olive Island Kitchen
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="ivory-l-shaped-modular-kitchen.webp"
            data-title="Ivory &amp; Marble L-Shaped Modular Kitchen"
          >
            <img
              src="ivory-l-shaped-modular-kitchen.webp"
              loading="lazy"
              alt="Ivory L-shaped modular kitchen with marble backsplash and bar seating"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Ivory Modular Kitchen
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="taupe-curved-island-kitchen.webp"
            data-title="Taupe Modular Kitchen &amp; Curved Breakfast Bar"
          >
            <img
              src="taupe-curved-island-kitchen.webp"
              loading="lazy"
              alt="Taupe modular kitchen with curved breakfast island and timber slats"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Taupe Curved Kitchen
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="sage-fluted-breakfast-island.webp"
            data-title="Sage Fluted Breakfast Counter · Two Views"
          >
            <img
              src="sage-fluted-breakfast-island.webp"
              loading="lazy"
              alt="Sage green fluted breakfast counter study in two elevations"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Sage Fluted Counter
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="curved-taupe-bar-counter-side.webp"
            data-title="Curved Taupe Bar Island · Side Elevation"
          >
            <img
              src="curved-taupe-bar-counter-side.webp"
              loading="lazy"
              alt="Side elevation of curved taupe breakfast bar counter with stools"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Curved Bar Island
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="fluted-taupe-bar-stools-view.webp"
            data-title="Fluted Breakfast Counter &amp; Bar Stools"
          >
            <img
              src="fluted-taupe-bar-stools-view.webp"
              loading="lazy"
              alt="Fluted breakfast counter with upholstered bar stools and under-lit base"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Fluted Bar Seating
            </div>
          </div>
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="minimal-taupe-island-front.webp"
            data-title="Minimalist Taupe Island · Front View"
          >
            <img
              src="minimal-taupe-island-front.webp"
              loading="lazy"
              alt="Front elevation of minimalist taupe kitchen island with toe-kick lighting"
            />
            <div className="cap">
              <span className="tag">Kitchen · V-Ray</span>Minimalist Bar Island
            </div>
          </div>

          {/*  BATHROOMS  */}
          <div
            className="g-item"
            data-cat="bathroom"
            data-lightbox="bathroom-render.png"
            data-title="Warm Bathroom Corridor · V-Ray"
          >
            <img
              src="bathroom-render.webp"
              loading="lazy"
              alt="Warm bathroom corridor"
            />
            <div className="cap">
              <span className="tag">Bathroom · V-Ray</span>Warm Corridor View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bathroom"
            data-lightbox="bathroom-render-view.png"
            data-title="Warm Stone Bathroom · V-Ray"
          >
            <img
              src="bathroom-render-view.webp"
              loading="lazy"
              alt="Warm stone bathroom"
            />
            <div className="cap">
              <span className="tag">Bathroom · V-Ray</span>Terrazzo &amp; Walnut
            </div>
          </div>
          <div
            className="g-item"
            data-cat="bathroom"
            data-lightbox="sketchup-bathroom.png"
            data-title="Bathroom · SketchUp Concept"
          >
            <img
              src="sketchup-bathroom.webp"
              loading="lazy"
              alt="SketchUp bathroom concept"
            />
            <div className="cap">
              <span className="tag">Bathroom · SketchUp</span>Glass Enclosure
              Concept
            </div>
          </div>

          {/*  COMMERCIAL  */}
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="cafe-chi-tha-visto-vray-render.jpeg"
            data-title="Chi Tha Visto — Café Interior"
          >
            <img
              src="cafe-chi-tha-visto-vray-render.webp"
              loading="lazy"
              alt="Café interior"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Chi Tha Visto Café
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="mall.png"
            data-title="Mall Entrance · Concept Render"
          >
            <img src="mall.webp" loading="lazy" alt="Mall entrance" />
            <div className="cap">
              <span className="tag">Commercial · SketchUp</span>Mall Entrance
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="mall-1.png"
            data-title="Mall Frontage · Plaza View"
          >
            <img src="mall-1.webp" loading="lazy" alt="Mall plaza view" />
            <div className="cap">
              <span className="tag">Commercial · SketchUp</span>Plaza Frontage
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="mall2.png"
            data-title="Mall · Site Plan Perspective"
          >
            <img
              src="mall2.webp"
              loading="lazy"
              alt="Mall site plan perspective"
            />
            <div className="cap">
              <span className="tag">Commercial · SketchUp</span>Site Context
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-nails-room-front.webp"
            data-title="Makeup Studio · Nails Room"
          >
            <img
              src="beauty-studio-nails-room-front.webp"
              loading="lazy"
              alt="Nails studio room with backlit arch, marble manicure table and polish display"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Nails Studio
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-nails-room-arch.webp"
            data-title="Makeup Studio · Nails Bar Arch"
          >
            <img
              src="beauty-studio-nails-room-arch.webp"
              loading="lazy"
              alt="Alternate angle of nails studio showing arched polish display wall"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Nails Bar · Alt View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-spa-treatment-room.webp"
            data-title="Makeup Studio · Spa &amp; Treatment Room"
          >
            <img
              src="beauty-studio-spa-treatment-room.webp"
              loading="lazy"
              alt="Spa treatment room with five treatment beds, woven pendants and botanical art"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Spa Treatment Room
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-hair-styling-salon.webp"
            data-title="Makeup Studio · Hair Styling Zone"
          >
            <img
              src="beauty-studio-hair-styling-salon.webp"
              loading="lazy"
              alt="Hair styling salon with backlit arched mirrors and salon chairs"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Hair Styling Salon
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-makeup-room-vanities.webp"
            data-title="Makeup Studio · Vanity Stations"
          >
            <img
              src="beauty-studio-makeup-room-vanities.webp"
              loading="lazy"
              alt="Makeup studio lined with illuminated vanity stations and hanging greenery"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Makeup Vanity Room
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-academy-theory-room.webp"
            data-title="Makeup Academy · Theory Classroom"
          >
            <img
              src="beauty-studio-academy-theory-room.webp"
              loading="lazy"
              alt="Makeup academy theory room with presentation screen and student desks"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Academy Theory Room
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-academy-lecture-view.webp"
            data-title="Makeup Academy · Lecture Wall View"
          >
            <img
              src="beauty-studio-academy-lecture-view.webp"
              loading="lazy"
              alt="Lecture wall inside makeup academy showing colour theory display"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Academy Lecture View
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="beauty-studio-academy-classroom-angle.webp"
            data-title="Makeup Academy · Classroom Perspective"
          >
            <img
              src="beauty-studio-academy-classroom-angle.webp"
              loading="lazy"
              alt="Side perspective of makeup academy classroom and backlit display shelves"
            />
            <div className="cap">
              <span className="tag">Commercial · V-Ray</span>Academy Perspective
            </div>
          </div>
          <div
            className="g-item"
            data-cat="commercial"
            data-lightbox="chi-tha-visto-mood-board.webp"
            data-title="Chi Tha Visto — Material &amp; Mood Board"
          >
            <img
              src="chi-tha-visto-mood-board.webp"
              loading="lazy"
              alt="Interior mood board and material palette for Chi Tha Visto café"
            />
            <div className="cap">
              <span className="tag">Commercial · Drawing</span>Chi Tha Visto Mood Board
            </div>
          </div>

          {/*  ARCHITECTURE (Exteriors)  */}
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="full-residential-house.png"
            data-title="Modern Residence · Exterior"
          >
            <img
              src="full-residential-house.webp"
              loading="lazy"
              alt="Modern 3-story residence"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Modern Residence
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="exterior-house-plan.png"
            data-title="Narrow-Lot Row House · Exterior"
          >
            <img
              src="exterior-house-plan.webp"
              loading="lazy"
              alt="Narrow-lot row house"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Row House Facade
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="exterior-house-plan-1.png"
            data-title="Narrow-Lot Row House · Alt View"
          >
            <img
              src="exterior-house-plan-1.webp"
              loading="lazy"
              alt="Row house alternate view"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Row House · Alt
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="complete-house.png"
            data-title="Compact Patio House"
          >
            <img
              src="complete-house.webp"
              loading="lazy"
              alt="Compact patio house"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Patio House
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="complete-house-variant.png"
            data-title="Compact Patio House · Variant"
          >
            <img
              src="complete-house-variant.webp"
              loading="lazy"
              alt="Patio house variant"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Patio House ·
              Variant
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="complete-house-plan-2.png"
            data-title="Compact Patio House · Two-Storey"
          >
            <img
              src="complete-house-plan-2.webp"
              loading="lazy"
              alt="Two-storey compact house"
            />
            <div className="cap">
              <span className="tag">Architecture · SketchUp</span>Two-Storey Variant
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="isometric-house.png"
            data-title="Residence · Isometric"
          >
            <img
              src="isometric-house.webp"
              loading="lazy"
              alt="Isometric house"
            />
            <div className="cap">
              <span className="tag">Architecture · Drawing</span>Isometric Study
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="classical-arched-villa-exterior.webp"
            data-title="Double-Height Arched Villa Exterior"
          >
            <img
              src="classical-arched-villa-exterior.webp"
              loading="lazy"
              alt="Classical two-storey villa facade with double-height arched window"
            />
            <div className="cap">
              <span className="tag">Architecture · V-Ray</span>Arched Villa Facade
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="twilight-arched-villa-facade.webp"
            data-title="Neo-Classical Arched Residence · Dusk View"
          >
            <img
              src="twilight-arched-villa-facade.webp"
              loading="lazy"
              alt="Twilight exterior render of neo-classical villa with warm architectural lighting"
            />
            <div className="cap">
              <span className="tag">Architecture · V-Ray</span>Twilight Villa Exterior
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="urban-timber-clad-residence.webp"
            data-title="Four-Storey Urban Residence · Timber Louvers"
          >
            <img
              src="urban-timber-clad-residence.webp"
              loading="lazy"
              alt="Four-storey narrow-lot urban house with timber cladding and glass balconies"
            />
            <div className="cap">
              <span className="tag">Architecture · V-Ray</span>Urban Timber Facade
            </div>
          </div>
          <div
            className="g-item"
            data-cat="architecture"
            data-lightbox="contemporary-corner-villa-dusk.webp"
            data-title="Contemporary Glass &amp; Stone Villa · Exterior"
          >
            <img
              src="contemporary-corner-villa-dusk.webp"
              loading="lazy"
              alt="Contemporary corner residence with cantilevered balconies and landscaped street"
            />
            <div className="cap">
              <span className="tag">Architecture · V-Ray</span>Contemporary Corner Villa
            </div>
          </div>

          {/*  Extras  */}
          <div
            className="g-item"
            data-cat="kitchen"
            data-lightbox="max-wardobe.png"
            data-title="Wardrobe Unit · 3ds Max"
          >
            <img
              src="max-wardobe.webp"
              loading="lazy"
              alt="Wardrobe unit 3ds Max"
            />
            <div className="cap">
              <span className="tag">Joinery · 3ds Max</span>Wardrobe Unit
            </div>
          </div>
        </div>

        {/*  CASE STUDIES  */}
        <div className="case-studies">
          <div className="case reveal">
            <div className="cnum">01</div>
            <div>
              <h4>The Fluted Retreat — Master Bedroom</h4>
              <p>
                Brief: a quiet, hotel-like bedroom in a compact floor plate.
                Solution: a full-height upholstered headboard in warm linen,
                flanked by vertical teak fluting that visually raises the
                ceiling. Globe chandelier and bedside orbs layer light at three
                heights.
              </p>
            </div>
            <div className="tools">SketchUp · V-Ray · AutoCAD</div>
          </div>
          <div className="case reveal">
            <div className="cnum">02</div>
            <div>
              <h4>Warm Stone Bathroom</h4>
              <p>
                Brief: a small guest bathroom that doesn't feel like one.
                Solution: a terrazzo feature wall paired with a walnut vanity, a
                walk-in shower in charcoal, and warm downlights — all tied
                together by a tonal stone floor.
              </p>
            </div>
            <div className="tools">SketchUp · V-Ray</div>
          </div>
          <div className="case reveal">
            <div className="cnum">03</div>
            <div>
              <h4>Chi Tha Visto — Café Concept</h4>
              <p>
                Brief: a 25-seat neighbourhood café with a strong street-view
                moment. Solution: arched floor-to-ceiling glazing, a perforated
                brass screen wall, and a mix of low lounge and two-top seating
                in a deep navy and warm-wood palette.
              </p>
            </div>
            <div className="tools">Revit · SketchUp · V-Ray</div>
          </div>
          <div className="case reveal">
            <div className="cnum">04</div>
            <div>
              <h4>Mall Frontage — Academic Project</h4>
              <p>
                Brief: design a neighbourhood-scale retail anchor with clear
                circulation and a welcoming civic plaza. Solution: a split-level
                block with a shaded plaza, pedestrian crossing, and a rhythmic
                glazed façade visible from the street.
              </p>
            </div>
            <div className="tools">SketchUp · AutoCAD</div>
          </div>
          <div className="case reveal">
            <div className="cnum">05</div>
            <div>
              <h4>Classical Living Room</h4>
              <p>
                Brief: a formal living room with symmetry and restraint.
                Solution: wall moulding rectangles behind a neutral sofa, a
                four-frame gallery wall, and a brass sputnik chandelier against
                deep-teal walls — rendered in V-Ray from a 3ds Max model.
              </p>
            </div>
            <div className="tools">3ds Max · V-Ray</div>
          </div>
        </div>
      </div>
    </section>

    {/*  TECHNICAL DRAWINGS  */}
    <section id="technical">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Technical Drawings</span>
          <h2>Plans, elevations &amp; isometrics.</h2>
          <p>
            A sample of the working drawings, isometric studies, and detail
            drawings produced in AutoCAD.
          </p>
          <p style={{"marginTop":"0.5rem","fontSize":"0.85rem"}}>
            <a href="Shilpi%20Sharma%20-%20Interior%20Designer%20Portfolio.pdf" target="_blank" style={{"color":"var(--accent)","textDecoration":"none","borderBottom":"1px solid var(--accent)","paddingBottom":"2px"}}>Full drawing set available in the Portfolio PDF →</a>
          </p>
        </div>

        <div className="gallery-grid">
          <div
            className="g-item tech"
            data-lightbox="house-layout.png"
            data-title="Residential Floor Plan"
          >
            <img src="house-layout.webp" loading="lazy" alt="House floor plan" />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>House Layout
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="house-layout-2.png"
            data-title="Residential Floor Plan · Variant"
          >
            <img
              src="house-layout-2.webp"
              loading="lazy"
              alt="House floor plan variant"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>House Layout · Variant
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="house-layout-front-elevation.png"
            data-title="House — Plan &amp; Elevation"
          >
            <img
              src="house-layout-front-elevation.webp"
              loading="lazy"
              alt="House layout and elevation"
            />
            <div className="cap">
              <span className="tag">Drawing · AutoCAD</span>Layout + Elevation
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="house-plan-2-floor.png"
            data-title="Two-Floor House Plan"
          >
            <img
              src="house-plan-2-floor.webp"
              loading="lazy"
              alt="Two-floor house plan"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Two-Floor Plan
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="front-house-elevation.png"
            data-title="Front House Elevation"
          >
            <img
              src="front-house-elevation.webp"
              loading="lazy"
              alt="Front elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>Front Elevation
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="first-floor-elevation.png"
            data-title="First Floor Elevation"
          >
            <img
              src="first-floor-elevation.webp"
              loading="lazy"
              alt="First floor elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>First Floor
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="second-floor-elevation.png"
            data-title="Second Floor Elevation"
          >
            <img
              src="second-floor-elevation.webp"
              loading="lazy"
              alt="Second floor elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>Second Floor
            </div>
          </div>

          <div
            className="g-item tech"
            data-lightbox="bathroom-floor-plan.png"
            data-title="Bathroom Floor Plan"
          >
            <img
              src="bathroom-floor-plan.webp"
              loading="lazy"
              alt="Bathroom floor plan"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Bathroom Plan
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="bathroom-layout.png"
            data-title="Bathroom Layout"
          >
            <img
              src="bathroom-layout.webp"
              loading="lazy"
              alt="Bathroom layout"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Bathroom Layout
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="bathroom-layout-plumbing.png"
            data-title="Bathroom — Plumbing"
          >
            <img
              src="bathroom-layout-plumbing.webp"
              loading="lazy"
              alt="Bathroom plumbing"
            />
            <div className="cap">
              <span className="tag">Drawing · AutoCAD</span>Plumbing Layout
            </div>
          </div>

          <div
            className="g-item tech"
            data-lightbox="bedroom-elevation.png"
            data-title="Bedroom Elevation"
          >
            <img
              src="bedroom-elevation.webp"
              loading="lazy"
              alt="Bedroom elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>Bedroom Elevation
            </div>
          </div>
          <div
            className="g-item tech"
            data-lightbox="bed-isometric.png"
            data-title="Bed — Isometric"
          >
            <img src="bed-isometric.webp" loading="lazy" alt="Bed isometric" />
            <div className="cap">
              <span className="tag">Isometric · AutoCAD</span>Bed Unit
            </div>
          </div>
          <div
            className="g-item tech"
            data-lightbox="bedroom-layout-autocad.png"
            data-title="Bedroom Layout"
          >
            <img
              src="bedroom-layout-autocad.webp"
              loading="lazy"
              alt="Bedroom layout"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Bedroom Layout
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="bedroom-one-point-perspective.png"
            data-title="Bedroom · One-Point Perspective"
          >
            <img
              src="bedroom-one-point-perspective.webp"
              loading="lazy"
              alt="Bedroom perspective"
            />
            <div className="cap">
              <span className="tag">Drawing</span>One-Point Perspective
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="2d-bed.png"
            data-title="Bed · 2D Drawing"
          >
            <img src="2d-bed.webp" loading="lazy" alt="2D bed drawing" />
            <div className="cap">
              <span className="tag">2D · AutoCAD</span>Bed Detail
            </div>
          </div>

          <div
            className="g-item tech"
            data-lightbox="kitchen-layout.png"
            data-title="Kitchen Layout"
          >
            <img src="kitchen-layout.webp" loading="lazy" alt="Kitchen layout" />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Kitchen Layout
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="kitchen-elevation.png"
            data-title="Kitchen Elevation"
          >
            <img
              src="kitchen-elevation.webp"
              loading="lazy"
              alt="Kitchen elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>Kitchen Elevation
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="kitchen-isometric-view.png"
            data-title="Kitchen · Isometric"
          >
            <img
              src="kitchen-isometric-view.webp"
              loading="lazy"
              alt="Kitchen isometric"
            />
            <div className="cap">
              <span className="tag">Isometric · AutoCAD</span>Kitchen Isometric
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="kitchen-perspective.png"
            data-title="Kitchen · Perspective"
          >
            <img
              src="kitchen-perspective.webp"
              loading="lazy"
              alt="Kitchen perspective"
            />
            <div className="cap">
              <span className="tag">Drawing</span>Kitchen Perspective
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="kitchen-isometric.png"
            data-title="Kitchen · Isometric Alt"
          >
            <img
              src="kitchen-isometric.webp"
              loading="lazy"
              alt="Kitchen isometric alt"
            />
            <div className="cap">
              <span className="tag">Isometric · AutoCAD</span>Kitchen Alt
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="modular-kitchen-layout.png"
            data-title="Modular Kitchen Layout"
          >
            <img
              src="modular-kitchen-layout.webp"
              loading="lazy"
              alt="Modular kitchen layout"
            />
            <div className="cap">
              <span className="tag">Plan · AutoCAD</span>Modular Layout
            </div>
          </div>

          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="tv-unit.png"
            data-title="TV Unit · Elevation"
          >
            <img src="tv-unit.webp" loading="lazy" alt="TV unit" />
            <div className="cap">
              <span className="tag">Joinery · AutoCAD</span>TV Unit
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="tv-unit-isometric.png"
            data-title="TV Unit · Isometric"
          >
            <img
              src="tv-unit-isometric.webp"
              loading="lazy"
              alt="TV unit isometric"
            />
            <div className="cap">
              <span className="tag">Isometric · AutoCAD</span>TV Unit
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="wardrobe.png"
            data-title="Wardrobe"
          >
            <img src="wardrobe.webp" loading="lazy" alt="Wardrobe" />
            <div className="cap">
              <span className="tag">Joinery · AutoCAD</span>Wardrobe
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="wardrobe1.png"
            data-title="Wardrobe · Variant"
          >
            <img src="wardrobe1.webp" loading="lazy" alt="Wardrobe variant" />
            <div className="cap">
              <span className="tag">Joinery · AutoCAD</span>Wardrobe · Variant
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="wardrobe-variant.png"
            data-title="Wardrobe · Detail"
          >
            <img
              src="wardrobe-variant.webp"
              loading="lazy"
              alt="Wardrobe detail"
            />
            <div className="cap">
              <span className="tag">Joinery · AutoCAD</span>Wardrobe Detail
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="2d-sofa.png"
            data-title="Sofa · 2D Drawing"
          >
            <img src="2d-sofa.webp" loading="lazy" alt="2D sofa" />
            <div className="cap">
              <span className="tag">2D · AutoCAD</span>Sofa Drawing
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="isometric-single-sofa.png"
            data-title="Single Sofa · Isometric"
          >
            <img
              src="isometric-single-sofa.webp"
              loading="lazy"
              alt="Sofa isometric"
            />
            <div className="cap">
              <span className="tag">Isometric · AutoCAD</span>Single Sofa
            </div>
          </div>

          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="l-shaped-stair.png"
            data-title="L-Shaped Staircase"
          >
            <img src="l-shaped-stair.webp" loading="lazy" alt="L-shaped stair" />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>L-Shaped Stair
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="u-shaped-stair-case.png"
            data-title="U-Shaped Staircase"
          >
            <img
              src="u-shaped-stair-case.webp"
              loading="lazy"
              alt="U-shaped stair"
            />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>U-Shaped Stair
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="stairs-plan-front-elevation.png"
            data-title="Stairs — Plan &amp; Elevation"
          >
            <img
              src="stairs-plan-front-elevation.webp"
              loading="lazy"
              alt="Stairs plan and elevation"
            />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>Stair Plan + Elevation
            </div>
          </div>

          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="false-ceiling-design.png"
            data-title="False Ceiling Design"
          >
            <img
              src="false-ceiling-design.webp"
              loading="lazy"
              alt="False ceiling design"
            />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>False Ceiling
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="polar-design.png"
            data-title="Polar Ceiling Design"
          >
            <img
              src="polar-design.webp"
              loading="lazy"
              alt="Polar ceiling design"
            />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>Polar Design
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="temple-elevation.png"
            data-title="Temple Elevation"
          >
            <img
              src="temple-elevation.webp"
              loading="lazy"
              alt="Temple elevation"
            />
            <div className="cap">
              <span className="tag">Elevation · AutoCAD</span>Puja Unit
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="door.png"
            data-title="Door Detail"
          >
            <img src="door.webp" loading="lazy" alt="Door detail" />
            <div className="cap"><span className="tag">Detail · AutoCAD</span>Door</div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="lamp.png"
            data-title="Lamp Study"
          >
            <img src="lamp.webp" loading="lazy" alt="Lamp drawing" />
            <div className="cap"><span className="tag">Detail · AutoCAD</span>Lamp</div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="table.png"
            data-title="Table Drawing"
          >
            <img src="table.webp" loading="lazy" alt="Table drawing" />
            <div className="cap">
              <span className="tag">Detail · AutoCAD</span>Table
            </div>
          </div>

          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="showroom-layout.png"
            data-title="Showroom Layout"
          >
            <img
              src="showroom-layout.webp"
              loading="lazy"
              alt="Showroom layout"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Showroom Plan
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="showroom-elevation.png"
            data-title="Showroom Elevation"
          >
            <img
              src="showroom-elevation.webp"
              loading="lazy"
              alt="Showroom elevation"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Showroom Elevation
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="showroom-front-elevation.png"
            data-title="Showroom Front Elevation"
          >
            <img
              src="showroom-front-elevation.webp"
              loading="lazy"
              alt="Showroom front elevation"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Showroom Front
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="showroom-electric-and-falsa-ceilling.png"
            data-title="Showroom — Electrical &amp; Ceiling"
          >
            <img
              src="showroom-electric-and-falsa-ceilling.webp"
              loading="lazy"
              alt="Showroom electrical ceiling"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Electrical + Ceiling
            </div>
          </div>

          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="hospital-layout.png"
            data-title="Hospital · Ground Floor Plan"
          >
            <img
              src="hospital-layout.webp"
              loading="lazy"
              alt="Hospital ground floor"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Hospital Ground Floor
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="hospital-second-floor.png"
            data-title="Hospital · Second Floor Plan"
          >
            <img
              src="hospital-second-floor.webp"
              loading="lazy"
              alt="Hospital second floor"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Hospital Second Floor
            </div>
          </div>
          <div
            className="g-item tech" data-tech-hidden
            data-lightbox="electric-symbols-hospital.png"
            data-title="Hospital · Electrical Symbols"
          >
            <img
              src="electric-symbols-hospital.webp"
              loading="lazy"
              alt="Hospital electrical symbols"
            />
            <div className="cap">
              <span className="tag">Commercial · AutoCAD</span>Hospital Electrical
            </div>
          </div>
        </div>

        <div style={{"textAlign":"center","marginTop":"2rem"}}>
          <button className="btn ghost" id="techToggle" type="button" style={{"cursor":"pointer"}}>
            View All Drawings (38) ↓
          </button>
        </div>

      </div>
    </section>

    {/*  PERSONA  */}
    <section id="persona">
      <div className="persona-grid reveal">
        <div className="persona-img">
          <img
            src="shilpi-sharma-interior-designer-lucknow.webp"
            alt="Shilpi Sharma, interior designer based in Lucknow, India"
            loading="lazy"
          />
          <div className="persona-badge">
            <div className="pb-num">Lucknow</div>
            <div className="pb-lbl">Designing Across India</div>
          </div>
        </div>
        <div className="persona-text">
          <span className="p-eyebrow">The Designer</span>
          <h2>Designing rooms with the care of a <em>storyteller</em>.</h2>
          <p className="p-lede">
            Interiors are more than finishes — they're how a home remembers you.
            My work begins on paper, with how a family actually moves through a
            room, and ends in the details: the grain of a wood, the fall of a
            curtain, the way morning light lands on a wall. Every project is a
            quiet conversation between material, proportion, and the person
            who'll live there.
          </p>
          <div className="persona-cols">
            <div className="persona-col">
              <h3>Craft Focus</h3>
              <ul>
                <li>Residential Interiors</li>
                <li>3D Visualisation &amp; V-Ray</li>
                <li>AutoCAD Drafting</li>
                <li>SketchUp &amp; 3ds Max</li>
              </ul>
            </div>
            <div className="persona-col">
              <h3>Philosophy</h3>
              <ul>
                <li>Material as Story</li>
                <li>Proportion over Trend</li>
                <li>Lit for Real Living</li>
                <li>Details that Age Well</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  SKILLS  */}
    <section id="skills">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Capabilities</span>
          <h2>Software &amp; design skills.</h2>
          <p>
            A working toolkit built across two years of studio coursework — from
            manual drafting to photoreal rendering.
          </p>
        </div>
        <div className="skills-grid">
          <div className="skills-col reveal">
            <h3>Software</h3>
            <div className="skill-row">
              <div className="top">
                <span>AutoCAD (2D &amp; 3D)</span><span>Advanced</span>
              </div>
              <div className="bar" style={{"-W":"92%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top"><span>SketchUp</span><span>Advanced</span></div>
              <div className="bar" style={{"-W":"90%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>3ds Max</span><span>Intermediate+</span>
              </div>
              <div className="bar" style={{"-W":"80%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>V-Ray</span><span>Intermediate+</span>
              </div>
              <div className="bar" style={{"-W":"82%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>Revit &amp; Revit Map</span><span>Intermediate</span>
              </div>
              <div className="bar" style={{"-W":"72%"}}></div>
            </div>
          </div>
          <div className="skills-col reveal">
            <h3>Design Skills</h3>
            <div className="skill-row">
              <div className="top">
                <span>Manual drafting — residential</span><span>Strong</span>
              </div>
              <div className="bar" style={{"-W":"90%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>Manual drafting — commercial</span><span>Strong</span>
              </div>
              <div className="bar" style={{"-W":"85%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>3D Visualisation</span><span>Strong</span>
              </div>
              <div className="bar" style={{"-W":"88%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>Rendering &amp; Post-Production</span><span>Strong</span>
              </div>
              <div className="bar" style={{"-W":"85%"}}></div>
            </div>
            <div className="skill-row">
              <div className="top">
                <span>Walkthrough Animation</span><span>Developing</span>
              </div>
              <div className="bar" style={{"-W":"70%"}}></div>
            </div>
            <div className="capabilities" style={{"marginTop":"1.5rem"}}>
              <span className="chip">Space planning</span
              ><span className="chip">Material palettes</span
              ><span className="chip">Lighting design</span>
              <span className="chip">Mood boards</span
              ><span className="chip">Working drawings</span
              ><span className="chip">Furniture layouts</span>
              <span className="chip">Isometric studies</span
              ><span className="chip">False-ceiling detailing</span
              ><span className="chip">Client presentations</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  EXPERIENCE  */}
    <section id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Experience &amp; Education</span>
          <h2>Where I've been learning and working.</h2>
        </div>
        <div className="timeline reveal">
          <div className="tl-item">
            <div className="when">July 2026 — Present <span style={{"color":"var(--accent)","fontSize":"0.65rem","letterSpacing":"0.15em","fontWeight":"600","marginLeft":"0.45rem"}}>· Current Role</span></div>
            <h4>Interior Designer</h4>
            <div className="where">Deckwood Decor</div>
            <p>
              Preparing plans and elevations for interior design work, creating
              3D models and visualisations to communicate design concepts, and
              handling space planning and material selection.
            </p>
          </div>
          <div className="tl-item">
            <div className="when">April 2026 — Present</div>
            <h4>3D Visualiser</h4>
            <div className="where">Vastu Srajan · Lucknow</div>
            <p>
              Translating 2D floor plans and design concepts into accurate 3D
              spatial models and producing photorealistic renders and visual
              materials for residential and commercial interiors.
            </p>
          </div>
          <div className="tl-item">
            <div className="when">2024 — 2026</div>
            <h4>M.Voc in Interior Design (MBA-equivalent)</h4>
            <div className="where">Mangalayatan University</div>
            <p>
              Two-year postgraduate programme covering space planning, technical
              drawing, 3D modelling, materials, services (plumbing &amp;
              electrical layouts), and project management. Graduated June
              2026.
            </p>
            <a
              className="doc"
              href="Diploma%20Certificate%20from%20institue.pdf"
              target="_blank"
              >View Certificate ↗</a
            >
          </div>
          <div className="tl-item">
            <div className="when">Academic Studio Projects</div>
            <h4>Residential &amp; Commercial Design Studio</h4>
            <div className="where">Coursework &amp; Independent Briefs</div>
            <p>
              Delivered full sets of residential interiors (bedrooms, kitchens,
              living rooms, bathrooms) and commercial projects (café, showroom,
              hospital, shopping centre) — from layout and elevation through 3D
              modelling and V-Ray render.
            </p>
          </div>
          <div className="tl-item">
            <div className="when">2 Months</div>
            <h4>3D Layout Modeler</h4>
            <div className="where">Vastu Srajan</div>
            <p>
              Completed 3D modeling of layouts, translating 2D floor plans and design concepts into highly accurate 3D spatial models.
            </p>
          </div>
          <div className="tl-item">
            <div className="when">Looking Forward · 2026</div>
            <h4>Open to Full-Time Roles</h4>
            <div className="where">
              Interior Design Studios · Architecture Firms
            </div>
            <p>
              Seeking a junior interior designer or 3D visualiser role where I
              can contribute to residential and commercial projects while
              continuing to grow in 3ds Max, V-Ray, and Revit.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/*  TESTIMONIALS  */}
    <section id="testimonials">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Client Words</span>
          <h2>What people <em>say.</em></h2>
          <p>
            Kind words from clients and collaborators I've had the pleasure of working with.
          </p>
        </div>

        <div className="testimonial-grid">
          <div className="t-card reveal">
            <div className="t-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p className="t-quote">
              "Shilpi understood exactly what we wanted for our 3 BHK flat — warm, functional,
              and nothing overdone. The V-Ray renders gave us complete confidence before a single
              brick was touched."
            </p>
            <div className="t-author">
              <strong>Anjali & Rohit Verma</strong>
              <span>Homeowners, Gomti Nagar, Lucknow</span>
            </div>
          </div>

          <div className="t-card reveal">
            <div className="t-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p className="t-quote">
              "We run a small cafe and needed a design that felt both cozy and Instagram-worthy.
              Shilpi delivered a concept that brought in more footfall within the first month."
            </p>
            <div className="t-author">
              <strong>Meera Kapoor</strong>
              <span>Café Owner, Hazratganj, Lucknow</span>
            </div>
          </div>

          <div className="t-card reveal">
            <div className="t-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p className="t-quote">
              "Hired Shilpi for remote 3D visualisation of a retail showroom. The turnaround was
              fast, the renders were photoreal, and the client signed off in one meeting."
            </p>
            <div className="t-author">
              <strong>Vikram Singh</strong>
              <span>Architect, Delhi NCR</span>
            </div>
          </div>
        </div>

        <p className="t-note reveal" style={{"textAlign":"center","marginTop":"2rem","fontSize":"0.82rem","color":"var(--muted)","fontStyle":"italic"}}>
          ← These are placeholder testimonials — edit them in <code>src/App.jsx</code> with real client reviews. →
        </p>
      </div>
    </section>

    {/*  COST ESTIMATOR  */}
    <section id="estimate">
      <div className="wrap reveal">
        <div className="est-intro">
          <span className="eyebrow">Instant Estimate</span>
          <h2>How much will it cost to design your home?</h2>
          <p>
            Tell me a little about your home and I'll share a market-typical
            price range, by room — before we ever get on a call.
          </p>
        </div>

        <div className="est-wiz" id="estWiz">
          <div className="est-progress" id="estProgress">
            <div className="est-prog active" data-s="1">
              <span className="pn">1</span>BHK
            </div>
            <div className="est-prog" data-s="2">
              <span className="pn">2</span>Rooms
            </div>
            <div className="est-prog" data-s="3">
              <span className="pn">3</span>Package
            </div>
            <div className="est-prog" data-s="4">
              <span className="pn">4</span>Estimate
            </div>
          </div>

          <div className="est-step active" data-step="1">
            <h3>Select your BHK type</h3>
            <p className="step-sub">
              Pick the configuration that matches your home.
            </p>
            <div className="bhk-list" id="bhkList"></div>
          </div>

          <div className="est-step" data-step="2">
            <h3>Select the rooms you'd like designed</h3>
            <p className="step-sub">Adjust counts to match your plan.</p>
            <div className="rooms-list" id="roomsList"></div>
          </div>

          <div className="est-step" data-step="3">
            <h3>Pick your package</h3>
            <p className="step-sub">
              Choose the finish level and brand palette you want.
            </p>
            <div className="pkg-list" id="pkgList"></div>
          </div>

          <div className="est-step" data-step="4">
            <h3>Your estimate is ready</h3>
            <p className="step-sub">
              Drop your details and I'll send a room-by-room breakdown.
            </p>
            <form className="est-form" id="estForm" novalidate>
              <div className="price-reveal">
                <div className="pr-label">Estimated range</div>
                <div className="pr-range" id="estPriceRange">
                  <em>&#8377;0 &#8211; &#8377;0</em>
                </div>
                <div className="pr-meta" id="estPriceMeta">for your home</div>
              </div>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                autocomplete="name"
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
                autocomplete="email"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number (+91)"
                required
                autocomplete="tel"
              />
              <label className="check-row"
                ><input type="checkbox" name="whatsapp" checked />Send me
                updates on WhatsApp</label
              >
              <input
                type="text"
                name="property"
                placeholder="Property name or locality (optional)"
                autocomplete="street-address"
              />
              <p className="privacy">
                By submitting, you agree to a one-time follow-up from Shilpi
                Sharma. No spam, no sharing with third parties.
              </p>
              <div className="est-success" id="estSuccess">
                Thank you &mdash; your estimate has been sent. I'll reach out
                within 24 hours with a room-by-room breakdown.
              </div>
            </form>
          </div>

          <div className="est-nav">
            <button type="button" className="est-back" id="estBack" disabled>
              &larr; Back
            </button>
            <button type="button" className="est-next" id="estNext">
              Next &rarr;
            </button>
          </div>
        </div>
        <p className="est-note">
          Estimates are indicative, based on current Lucknow / North India
          market rates. Your custom quote may vary with site conditions, brand
          choices, and scope.
        </p>
      </div>
    </section>

    {/*  CONTACT  */}
    <section id="contact">
      <div className="wrap reveal">
        <span className="eyebrow"
          >Let's work together · Lucknow & across India</span
        >
        <h2>Have a project, a role, or a question? <em>Let's talk.</em></h2>
        <p>
          Based in <strong>Lucknow</strong> — available in-person for interior
          design projects across the city, and remotely for 3D visualisation,
          V-Ray rendering, and CAD drafting anywhere in <strong>India</strong>.
          I'm also open to interviews, internships, and full-time roles starting
          mid-2026.
        </p>
        <div className="cta-row" style={{"justifyContent":"center"}}>
          <a className="btn" href="mailto:shilpi@thedesignfairy.in">Email Me →</a>
          <a className="btn ghost" href="tel:+917320855955"
            >Call · +91 7320855955</a
          >
        </div>

        {/*  CONTACT FORM  */}
        <form className="contact-form" id="contactForm" novalidate>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="cf-name">Your Name</label>
              <input
                type="text"
                id="cf-name"
                name="name"
                placeholder="Jane Smith"
                required
                autocomplete="name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="cf-email">Email Address</label>
              <input
                type="email"
                id="cf-email"
                name="email"
                placeholder="jane@studio.com"
                required
                autocomplete="email"
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="cf-subject">Subject</label>
            <input
              type="text"
              id="cf-subject"
              name="subject"
              placeholder="Job opportunity / Project enquiry"
            />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="cf-project-type">Project Type</label>
              <select id="cf-project-type" name="project_type" style={{"background":"var(--ivory)","border":"1px solid var(--line)","padding":"0.8rem 1rem","fontFamily":"inherit","fontSize":"0.92rem","color":"var(--charcoal)","outline":"none","borderRadius":"2px","width":"100%","transition":"border-color 0.25s ease","cursor":"pointer"}}>
                <option value="">Select…</option>
                <option value="Residential Interior Design">Residential Interior Design</option>
                <option value="Commercial Interior Design">Commercial Interior Design</option>
                <option value="3D Visualisation">3D Visualisation</option>
                <option value="CAD Drafting">CAD Drafting</option>
                <option value="Full Turnkey Project">Full Turnkey Project</option>
                <option value="Just Exploring">Just Exploring</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="cf-budget">Approximate Budget</label>
              <select id="cf-budget" name="budget" style={{"background":"var(--ivory)","border":"1px solid var(--line)","padding":"0.8rem 1rem","fontFamily":"inherit","fontSize":"0.92rem","color":"var(--charcoal)","outline":"none","borderRadius":"2px","width":"100%","transition":"border-color 0.25s ease","cursor":"pointer"}}>
                <option value="">Select…</option>
                <option value="Under ₹1 Lakh">Under ₹1 Lakh</option>
                <option value="₹1–3 Lakhs">₹1–3 Lakhs</option>
                <option value="₹3–7 Lakhs">₹3–7 Lakhs</option>
                <option value="₹7–15 Lakhs">₹7–15 Lakhs</option>
                <option value="Above ₹15 Lakhs">Above ₹15 Lakhs</option>
                <option value="Not Sure Yet">Not Sure Yet</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="cf-timeline">Preferred Timeline</label>
              <select id="cf-timeline" name="timeline" style={{"background":"var(--ivory)","border":"1px solid var(--line)","padding":"0.8rem 1rem","fontFamily":"inherit","fontSize":"0.92rem","color":"var(--charcoal)","outline":"none","borderRadius":"2px","width":"100%","transition":"border-color 0.25s ease","cursor":"pointer"}}>
                <option value="">Select…</option>
                <option value="Immediately">Immediately</option>
                <option value="Within 1–3 Months">Within 1–3 Months</option>
                <option value="3–6 Months">3–6 Months</option>
                <option value="Just Planning">Just Planning</option>
              </select>
            </div>
            <div className="form-field"></div>
          </div>
          <div className="form-field">
            <label htmlFor="cf-message">Message</label>
            <textarea
              id="cf-message"
              name="message"
              placeholder="Tell me about the role or project…"
              required
            ></textarea>
          </div>
          <button type="submit" className="btn">Send Message →</button>
          <p className="form-status" id="formStatus"></p>

          <div
            className="form-result"
            id="formResult"
            role="status"
            aria-live="polite"
          >
            <div className="fr-icon">
              <svg
                id="frIcon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              ></svg>
            </div>
            <h4 id="frTitle">Message sent</h4>
            <p className="fr-msg" id="frMessage">
              Thanks — I'll be in touch within 1–2 business days.
            </p>
            <button type="button" className="fr-action" id="frAction">
              Send another →
            </button>
          </div>
        </form>

        {/*  SOCIAL LINKS  */}
        <div className="social-links">
          <a
            className="social-link"
            href="https://www.linkedin.com/in/shilpi-sharma-76493b393/"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0z"
              />
            </svg>
          </a>
          <a
            className="social-link"
            href="https://www.instagram.com/the_design__fairy"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4.5" />
              <circle
                cx="17.5"
                cy="6.5"
                r=".5"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>
          <a
            className="social-link"
            href="https://mail.google.com/mail/?view=cm&to=shilpi@thedesignfairy.in"
            target="_blank"
            rel="noopener"
            aria-label="Email"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 7l10 7 10-7" />
            </svg>
          </a>
        </div>

        <div className="contact-methods">
          <div className="method">
            <div className="lbl">Email</div>
            <div className="val">
              <a href="mailto:shilpi@thedesignfairy.in"
                >shilpi@thedesignfairy.in</a
              >
            </div>
          </div>
          <div className="method">
            <div className="lbl">Phone</div>
            <div className="val">
              <a href="tel:+917320855955">+91 7320855955</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  FAQ  */}
    <section id="faq">
      <div className="wrap">
        <div className="section-head reveal" style={{"textAlign":"center"}}>
          <span className="eyebrow">FAQ</span>
          <h2>Frequently <em>asked.</em></h2>
        </div>
        <div className="faq-list reveal">
          <div className="faq-item">
            <button className="faq-q" aria-expanded="false">
              <span>What areas do you serve?</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="faq-a"><div className="faq-a-inner">
              I'm based in Lucknow and take on in-person interior design projects across the city and surrounding areas. For 3D visualisation, V-Ray rendering, and CAD drafting, I work remotely with clients anywhere in India.
            </div></div>
          </div>

          <div className="faq-item">
            <button className="faq-q" aria-expanded="false">
              <span>How long does a typical project take?</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="faq-a"><div className="faq-a-inner">
              A full residential interior (2-3 BHK) typically takes 6-10 weeks from concept to final renders, depending on scope and revisions. Smaller spaces like a single bedroom or kitchen can be done in 2-3 weeks.
            </div></div>
          </div>

          <div className="faq-item">
            <button className="faq-q" aria-expanded="false">
              <span>Do you offer free consultations?</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="faq-a"><div className="faq-a-inner">
              Yes — I offer a free 20-minute discovery call to understand your space, style preferences, and budget. After that, I share a detailed proposal and fee estimate. No obligation.
            </div></div>
          </div>

          <div className="faq-item">
            <button className="faq-q" aria-expanded="false">
              <span>What is the cost of interior design services?</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="faq-a"><div className="faq-a-inner">
              Costs vary by room size, finish level, and scope. Use the <a href="#estimate" style={{"color":"var(--accent)","textDecoration":"underline"}}>cost estimator</a> above to get an instant indicative range. A single room design starts around ₹60,000 for essentials, while a full 3 BHK luxury package can go up to ₹30L+.
            </div></div>
          </div>

          <div className="faq-item">
            <button className="faq-q" aria-expanded="false">
              <span>Do you work on both residential and commercial spaces?</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="faq-a"><div className="faq-a-inner">
              Absolutely. My portfolio includes residential interiors (bedrooms, kitchens, living rooms, bathrooms), commercial spaces (cafés, showrooms, retail), and institutional projects (hospital layouts). Each project gets the same detailed approach — from manual sketches to photoreal renders.
            </div></div>
          </div>
        </div>
      </div>
    </section>

    <footer>
      <div
        className="wrap"
        style={{"display":"flex","justifyContent":"space-between","alignItems":"center","flexWrap":"wrap","gap":"1rem"}}
      >
        <div>© 2026 Shilpi Sharma · Interior Designer</div>
        <div style={{"display":"flex","alignItems":"center","gap":"1.25rem"}}>
          <a
            href="https://www.linkedin.com/in/shilpi-sharma-76493b393/"
            target="_blank"
            rel="noopener"
            style={{"color":"var(--muted)","fontSize":"0.72rem","letterSpacing":"0.15em","textTransform":"uppercase","transition":"color 0.2s ease"}}
            onmouseover="this.style.color = 'var(--accent)'"
            onmouseout="this.style.color = 'var(--muted)'"
            >LinkedIn</a
          >
          <a
            href="https://www.instagram.com/the_design__fairy"
            target="_blank"
            rel="noopener"
            style={{"color":"var(--muted)","fontSize":"0.72rem","letterSpacing":"0.15em","textTransform":"uppercase","transition":"color 0.2s ease"}}
            onmouseover="this.style.color = 'var(--accent)'"
            onmouseout="this.style.color = 'var(--muted)'"
            >Instagram</a
          >
          <a
            href="terms.html"
            style={{"color":"var(--muted)","fontSize":"0.72rem","letterSpacing":"0.15em","textTransform":"uppercase","transition":"color 0.2s ease","textDecoration":"none"}}
            onmouseover="this.style.color = 'var(--accent)'"
            onmouseout="this.style.color = 'var(--muted)'"
            >Terms</a
          >
          <a
            href="privacy.html"
            style={{"color":"var(--muted)","fontSize":"0.72rem","letterSpacing":"0.15em","textTransform":"uppercase","transition":"color 0.2s ease","textDecoration":"none"}}
            onmouseover="this.style.color = 'var(--accent)'"
            onmouseout="this.style.color = 'var(--muted)'"
            >Privacy</a
          >
          <span
            style={{"letterSpacing":"0.2em","fontSize":"0.72rem","textTransform":"uppercase"}}
            >Portfolio · v2.0</span
          >
        </div>
      </div>
    </footer>

    {/*  LIGHTBOX  */}
    <div className="lightbox" id="lightbox">
      <div className="lb-close" id="lbClose">×</div>
      <div className="lb-nav lb-prev" id="lbPrev">‹</div>
      <div className="lb-nav lb-next" id="lbNext">›</div>
      <img id="lbImg" src="" alt="" />
      <div className="lb-cap" id="lbCap"></div>
    </div>

    {/*  STICKY DOWNLOADS  */}
    <div className="dl-dock" aria-label="Quick downloads">
      <a
        className="dl-btn resume"
        href="Shilpi%20Sharma%20-%20Resume.pdf"
        target="_blank"
        download
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 3v12" />
          <path d="M7 10l5 5 5-5" />
          <path d="M5 21h14" />
        </svg>
        Resume
      </a>
      <a
        className="dl-btn"
        href="Shilpi%20Sharma%20-%20Interior%20Designer%20Portfolio.pdf"
        target="_blank"
        download
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 3v12" />
          <path d="M7 10l5 5 5-5" />
          <path d="M5 21h14" />
        </svg>
        Portfolio PDF
      </a>
    </div>

    {/*  WHATSAPP FLOATING BUTTON  */}
    <a
      className="wa-float"
      href="https://wa.me/917320855955?text=Hi%2C%20I%27m%20interested%20in%20an%20interior%20design%20consultation."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    </a>

    {/*  BACK TO TOP  */}
    <button className="back-top" id="backTop" aria-label="Back to top">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>

    {/*  SCROLL PROGRESS BAR  */}
    <div className="scroll-progress" id="scrollProgress"></div>

    
  
    </>
  );
}
