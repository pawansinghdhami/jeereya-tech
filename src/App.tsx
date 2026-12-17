import { useEffect, useState, type SyntheticEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  ArrowUpRight,
  CloudCog,
  Database,
  MapPin,
  Mail,
  MessageCircle,
  Menu,
  Monitor,
  Play,
  Phone,
  Smartphone,
  ServerCog,
  X,
  Workflow,
} from "lucide-react";
import "./App.css";

const services = [
  {
    icon: <Monitor size={24} />,
    title: "Web Application Development",
    text: "Responsive, accessible web applications built with React, Angular and TypeScript.",
  },
  {
    icon: <Smartphone size={24} />,
    title: "Mobile App Development",
    text: "Cross-platform mobile experiences with React Native or Ionic and Angular.",
  },
  {
    icon: <ServerCog size={24} />,
    title: "Backend & API Engineering",
    text: "Java, Spring Boot and Python APIs, microservices, and integrations with external systems.",
  },
  {
    icon: <Workflow size={24} />,
    title: "Event-Driven Systems",
    text: "Reliable asynchronous workflows and event-driven applications using AWS SQS and SNS.",
  },
  {
    icon: <CloudCog size={24} />,
    title: "Cloud & DevOps",
    text: "AWS deployments, Docker, Kubernetes and CI/CD workflows for dependable delivery.",
  },
  {
    icon: <Database size={24} />,
    title: "Data & Caching",
    text: "Structured data and fast application experiences with PostgreSQL, MySQL and Redis.",
  },
];

const technologyGroups = [
  {
    title: "Frontend & Web",
    technologies: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Redux Toolkit",
      "TanStack Query",
      "Accessibility",
      "Responsive Design",
      "Performance Optimization",
    ],
  },
  {
    title: "Mobile",
    technologies: [
      "React Native",
      "Expo",
      "Ionic",
      "Capacitor",
      "Android & iOS Builds",
      "App Store Deployment",
    ],
  },
  {
    title: "Backend",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate / JPA",
      "Python",
      "FastAPI",
      "Django",
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "OpenAPI / Swagger",
      "Microservices",
    ],
  },
  {
    title: "Cloud & DevOps",
    technologies: [
      "AWS",
      "Lambda",
      "S3",
      "EC2",
      "RDS",
      "ECS",
      "CloudWatch",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "Terraform",
    ],
  },
  {
    title: "Messaging & Data",
    technologies: [
      "SQS",
      "SNS",
      "Apache Kafka",
      "RabbitMQ",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "MongoDB",
      "DynamoDB",
      "Elasticsearch / OpenSearch",
    ],
  },
  {
    title: "Testing & Quality",
    technologies: [
      "Vitest",
      "Jest",
      "Playwright",
      "Cypress",
      "JUnit",
      "Mockito",
      "Pytest",
      "Postman",
    ],
  },
];

const projects = [
  {
    name: "Secure Check (Vigilez)",
    type: "Cyber Security Platform",
    description:
      "A cybersecurity dashboard project, presented with its product walkthrough.",
    accent: "orange",
    image: "/images/SecureCheck.png",
    video: "/videos/SecureCheck.mp4",
  },
  {
    name: "Jeereya Fashion Studio",
    type: "Fashion E-commerce Website",
    description:
      "An e-commerce storefront with fashion imagery and a product walkthrough.",
    accent: "violet",
    image: "/images/jeereya%20fashion%20studio.png",
    video: "/videos/jeereya%20fashion%20studio.mp4",
  },
];

const enquiryServices = [
  "Web Application Development",
  "Mobile App Development",
  "Backend & API Engineering",
  "Cloud & DevOps",
  "Event-Driven Systems",
  "Other",
];

function App() {
  const [isSending, setIsSending] = useState(false);
  const [selectedEnquiryServices, setSelectedEnquiryServices] = useState<
    string[]
  >([]);
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedEnquiryServices.length === 0) {
      setStatus({
        type: "error",
        message: "Please select at least one service.",
      });
      return;
    }

    const form = event.currentTarget;
    setIsSending(true);
    setStatus(null);

    emailjs
      .sendForm("service_81cpd7i", "template_61nad98", form, {
        publicKey: "zfmcZ6FaEmdcm_yyR",
      })
      .then(() => {
        form.reset();
        setSelectedEnquiryServices([]);
        setCountry("");
        setStatus({
          type: "success",
          message: "Thank you! Your project details have been sent.",
        });
      })
      .catch(() => {
        setStatus({
          type: "error",
          message: "Email could not be sent. Please try again.",
        });
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    src: string;
  } | null>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!activeVideo) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeVideo]);

  return (
    <div className="site-shell">
      <header className="header">
        <a
          className="brand"
          href="#home"
          aria-label="Jeereya home"
          onClick={closeMenu}
        >
          <img className="brand-mark" src="/jeereya-mark.svg" alt="" />
          <span className="brand-copy">
            <span className="brand-name">Jeereya</span>
            <span className="brand-tagline">Build to Engage &amp; Innovate</span>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          className={menuOpen ? "nav nav-open" : "nav"}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#work" onClick={closeMenu}>
            Our Work
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let&apos;s Talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb orb-one" aria-hidden="true" />
          <div className="hero-orb orb-two" aria-hidden="true" />

          <div className="hero-content">
            <p className="eyebrow">Frontend Full-Stack Engineering Studio</p>
            <h1>
              We engineer
              <br />
              <span>digital products</span>
              <br />
              built for growth.
            </h1>
            <p className="hero-copy">
              We build reliable web, mobile and backend solutions that help
              businesses turn ideas into scalable digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Discuss a Project <ArrowRight size={17} />
              </a>
              <a className="button button-secondary" href="#work">
                Explore Work
              </a>
            </div>
            <div className="hero-tags" aria-label="Technology expertise">
              <span>React, Next.js &amp; Angular</span>
              <span>React Native</span>
              <span>Java, Python &amp; Node.js</span>
              <span>AWS SQS &amp; SNS</span>
            </div>
          </div>

          <div className="hero-visual">
            <article className="hero-showcase">
              <div className="hero-showcase-header">
                <span className="hero-showcase-indicator" />
                <span>Featured project</span>
                <span className="hero-showcase-category">
                  Cyber Security
                </span>
              </div>
              <div className="hero-showcase-image">
                <img
                  src="/images/SecureCheck.png"
                  alt="Secure Check (Vigilez) dashboard"
                />
              </div>
              <div className="hero-showcase-meta">
                <div>
                  <p>Selected work</p>
                  <h2>Secure Check (Vigilez)</h2>
                </div>
                <a href="#work" aria-label="Explore selected projects">
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 / Services</p>
              <h2>From interface to infrastructure</h2>
            </div>
            <p>
              Frontend product development, with the backend and cloud
              engineering to support it.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Learn about ${service.title}`}>
                  Learn more <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section technology" id="technology">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / Technology</p>
              <h2>Tools for the whole stack</h2>
            </div>
            <p>
              A practical toolkit for delivering connected web, mobile and
              cloud-ready products.
            </p>
          </div>
          <div className="technology-grid">
            {technologyGroups.map((group) => (
              <article className="technology-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="technology-tags">
                  {group.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section work" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">03 / Selected work</p>
              <h2>Featured projects</h2>
            </div>
            <a className="text-link" href="#contact">
              Start a conversation <ArrowRight size={16} />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project) => {
              const video = project.video;

              return (
                <article className="project-card" key={project.name}>
                  <div
                    className={`project-preview ${project.accent}${project.image ? " project-preview-image" : ""}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                      />
                    ) : (
                      <div className="mock-browser">
                        <div className="mock-bar">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="mock-sidebar">
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="mock-content">
                          <div className="mock-head" />
                          <div className="mock-stats">
                            <i />
                            <i />
                            <i />
                          </div>
                          <div className="mock-chart">
                            <b />
                            <b />
                            <b />
                            <b />
                            <b />
                            <b />
                            <b />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="project-meta">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.type}</p>
                      <p className="project-description">
                        {project.description}
                      </p>
                    </div>
                    {video ? (
                      <button
                        className="project-action"
                        type="button"
                        aria-label={`Play ${project.name} walkthrough`}
                        onClick={() =>
                          setActiveVideo({
                            title: project.name,
                            src: video,
                          })
                        }
                      >
                        <Play size={16} fill="currentColor" />
                      </button>
                    ) : (
                      <a
                        href="#contact"
                        aria-label={`View ${project.name} project`}
                      >
                        <ArrowUpRight size={20} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-copy">
            <p className="section-kicker">04 / About</p>
            <h2>
              Founder-led engineering.
              <br />
              Direct communication.
              <br />
              <span>Accountable delivery.</span>
            </h2>
            <p className="founder-byline">
              Founded and led by <strong>Pawan Singh Dhami</strong>
            </p>
            <div className="about-intro">
              <p>
                Jeereya is a founder-led engineering studio for businesses that
                need thoughtful digital products and dependable engineering. We
                put the user-facing experience first, creating responsive web and
                mobile applications with React, Next.js, Angular and React Native.
              </p>
              <p>
                Great products need more than a polished interface. We also
                build the APIs, Java and Python services, event-driven
                integrations, and AWS infrastructure behind it—bringing the
                pieces together into a solution designed to be maintainable as
                it grows.
              </p>
            </div>
          </div>
          <div className="about-details">
            <h3 className="about-promise-title">
              What working together looks like
            </h3>
            <ul className="about-promises">
              <li>
                <strong>Direct collaboration</strong>
                <span>Work directly with the engineer building your product.</span>
              </li>
              <li>
                <strong>Clear, iterative delivery</strong>
                <span>Agree on priorities, review progress, and refine as we go.</span>
              </li>
              <li>
                <strong>End-to-end thinking</strong>
                <span>
                  Consider the interface, APIs, integrations, and deployment
                  together.
                </span>
              </li>
            </ul>
            <div className="experience">
              <strong>10+</strong>
              <span>Years of engineering experience</span>
            </div>
          </div>
        </section>

        <section className="section process" id="process">
          <div className="section-heading">
            <div>
              <p className="section-kicker">05 / How we work</p>
              <h2>Simple, focused process</h2>
            </div>
          </div>
          <div className="process-grid">
            <article>
              <span>01</span>
              <h3>Discovery</h3>
              <p>
                Understand the product, users, technical constraints and
                business goals.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Delivery</h3>
              <p>
                Build in focused iterations with transparent progress and
                regular demos.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Ongoing Support</h3>
              <p>
                Maintain, improve and scale the solution under a clear ongoing
                agreement.
              </p>
            </article>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-copy">
            <p className="section-kicker">06 / Contact</p>
            <h2>Have an idea? Let&apos;s build it together.</h2>
            <p className="contact-intro">
              Tell us a little about your project. We&apos;ll review your
              enquiry and get back to you.
            </p>
            <div
              className="contact-next-steps"
              aria-labelledby="contact-next-steps-title"
            >
              <h3 id="contact-next-steps-title">What happens next?</h3>
              <ol>
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>We review your goals</strong>
                    <p>We&apos;ll understand what you want to build and why.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <strong>We clarify the scope</strong>
                    <p>We&apos;ll follow up on key details and priorities.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">03</span>
                  <div>
                    <strong>We discuss next steps</strong>
                    <p>We&apos;ll outline a practical way to move forward.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Full Name <b>*</b></span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Enter your full name"
                required
              />
            </label>
            <label>
              <span>Country <b>*</b></span>
              <select
                name="country"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                required
              >
                <option value="">Select your country</option>
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>United Arab Emirates</option>
                <option>Singapore</option>
                <option>Germany</option>
                <option>Other</option>
              </select>
            </label>
            {country === "Other" && (
              <label>
                <span>Enter your country <b>*</b></span>
                <input
                  type="text"
                  name="other_country"
                  placeholder="Your country"
                  required
                />
              </label>
            )}
            <label>
              <span>Email Address <b>*</b></span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email address"
                required
              />
            </label>
            <label>
              <span>Phone or WhatsApp Number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="Enter your contact number"
              />
            </label>
            <label className="full-field">
              <span>Project Description <b>*</b></span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your project, goals, and what you need help with"
                required
              />
            </label>
            <fieldset className="service-select-field full-field">
              <legend>What are you looking for? <b>*</b></legend>
              <input
                type="hidden"
                name="services"
                value={selectedEnquiryServices.join(", ")}
              />
              <div className="service-options">
                {enquiryServices.map((service) => {
                  const selected = selectedEnquiryServices.includes(service);

                  return (
                    <label
                      className={selected ? "service-option selected" : "service-option"}
                      key={service}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() =>
                          setSelectedEnquiryServices((current) =>
                            selected
                              ? current.filter((item) => item !== service)
                              : [...current, service],
                          )
                        }
                      />
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label>
              <span>When do you want to start? <b>*</b></span>
              <select name="timeline" defaultValue="" required>
                <option value="">Please select</option>
                <option>As soon as possible</option>
                <option>Within 1 month</option>
                <option>In 1–3 months</option>
                <option>Flexible</option>
              </select>
            </label>
            <button
              className="button button-primary"
              type="submit"
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Submit Project Enquiry"}
              {!isSending && <ArrowRight size={17} />}
            </button>

            {status && (
              <p className={`form-status ${status.type}`} role="alert">
                {status.message}
              </p>
            )}
            <p className="form-privacy full-field">
              We&apos;ll only use your details to respond to this enquiry.
            </p>
          </form>
        </section>

        <section className="contact-details-section" aria-labelledby="contact-details-title">
          <div className="contact-details-heading">
            <p className="section-kicker">Get in touch</p>
            <h2 id="contact-details-title">Contact information</h2>
          </div>
          <div className="contact-details-grid">
            <article className="contact-detail-card">
              <span className="contact-detail-icon"><Mail size={20} /></span>
              <div>
                <h3>Email</h3>
                <a href="mailto:jeereya.info@gmail.com">jeereya.info@gmail.com</a>
              </div>
            </article>
            <article className="contact-detail-card">
              <span className="contact-detail-icon"><Phone size={20} /></span>
              <div>
                <h3>Call</h3>
                <a href="tel:+919305353864">+91 9119 66 3419</a>
              </div>
            </article>
            <article className="contact-detail-card">
              <span className="contact-detail-icon"><MessageCircle size={20} /></span>
              <div>
                <h3>WhatsApp</h3>
                <a
                  href="https://wa.me/919119663419"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </article>
            <article className="contact-detail-card contact-address-card">
              <span className="contact-detail-icon"><MapPin size={20} /></span>
              <div>
                <h3>Address</h3>
                <address>
                  S-5/135 Ka 34 Saraswatipuram,
                  <br />
                  Gomti Nagar Extension,
                  <br />
                  Lucknow (226010) Uttar Pradesh,
                  <br />
                  India
                </address>
                <a
                  className="map-link"
                  href="https://www.google.com/maps/search/?api=1&query=S-5%2F135%20Ka%2034%2C%20Saraswatipuram%2C%20Gomti%20Nagar%20Extension%2C%20Lucknow%2C%20Uttar%20Pradesh%20226010%2C%20India"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on map <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      {activeVideo && (
        <div
          className="video-modal-backdrop"
          onClick={() => setActiveVideo(null)}
        >
          <section
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="video-modal-header">
              <h2 id="video-modal-title">{activeVideo.title} walkthrough</h2>
              <button
                className="video-modal-close"
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
              >
                <X size={20} />
              </button>
            </div>
            <video
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
              aria-label={`${activeVideo.title} one-minute walkthrough`}
            >
              Your browser does not support video playback.
            </video>
          </section>
        </div>
      )}

      <footer className="footer">
        <a className="brand" href="#home">
          <img className="brand-mark" src="/jeereya-mark.svg" alt="" />
          <span className="brand-copy">
            <span className="brand-name">Jeereya</span>
            <span className="brand-tagline">Build to Engage &amp; Innovate</span>
          </span>
        </a>
        <p>Web &amp; mobile apps · APIs · Cloud delivery</p>
        <div className="social-links">
          <a href="mailto:jeereya.info@gmail.com" aria-label="Email">
            <Mail size={17} />
          </a>
          <a
            href="https://linkedin.com/in/pawan-singh-dhami-63b366125"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            href="https://github.com/pawansinghdhami"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
