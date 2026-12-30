
import React from "react";
import { Link } from "react-router-dom";
function Home() {
  const services = [
    {
      icon: "fa-chart-line",
      title: "SEO Optimization",
    },
    {
      icon: "fa-laptop-code",
      title: "Web Design",
    },
    {
      icon: "fa-share-alt",
      title: "Social Media Marketing",
    },
    {
      icon: "fa-envelope-open-text",
      title: "Email Marketing",
    },
    {
      icon: "fa-mouse-pointer",
      title: "PPC Advertising",
    },
    {
      icon: "fa-mobile-alt",
      title: "App Development",
    },
  ];

  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <>
      {/* About Section */}
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="row g-5">
            <div
              className="col-lg-6 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div className="section-title position-relative mb-4 pb-2">
                <h6 className="position-relative text-primary ps-4">
                  About Us
                </h6>

                <h2 className="mt-2">
                  The best SEO solution with 10 years of experience
                </h2>
              </div>

              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum et
                tempor sit. Aliqu diam amet diam et eos labore. Clita erat
                ipsum et lorem et sit, sed stet no labore lorem sit.
                Sanctus clita duo justo et tempor eirmod magna dolore erat amet.
              </p>

              <div className="row g-3">
                <div className="col-sm-6">
                  <h6 className="mb-3">
                    <i className="fa fa-check text-primary me-2"></i>
                    Award Winning
                  </h6>

                  <h6 className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Professional Staff
                  </h6>
                </div>

                <div className="col-sm-6">
                  <h6 className="mb-3">
                    <i className="fa fa-check text-primary me-2"></i>
                    24/7 Support
                  </h6>

                  <h6 className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Fair Prices
                  </h6>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="d-flex align-items-center mt-4">
                <Link
                  className="btn btn-primary rounded-pill px-4 me-3"
                  to="/about"
                >
                  Read More
                </Link>

                <a
                  className="btn btn-outline-primary btn-square me-3"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a
                  className="btn btn-outline-primary btn-square me-3"
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-twitter"></i>
                </a>

                <a
                  className="btn btn-outline-primary btn-square me-3"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                </a>

                <a
                  className="btn btn-outline-primary btn-square"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                className="img-fluid wow zoomIn"
                data-wow-delay="0.5s"
                src="/img/about.jpg"
                alt="About Us"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div
            className="section-title position-relative text-center mb-5 pb-2 wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <h6 className="position-relative d-inline text-primary ps-4">
              Our Services
            </h6>

            <h2 className="mt-2">
              What Solutions We Provide
            </h2>
          </div>

          <div className="row g-4">
            {services.map((service, index) => (
              <div
                className="col-lg-4 col-md-6 wow zoomIn"
                data-wow-delay={`${index * 0.2 + 0.1}s`}
                key={service.title}
              >
                <div className="service-item d-flex flex-column justify-content-center text-center rounded">
                  <div className="service-icon flex-shrink-0">
                    <i className={`fa ${service.icon} fa-2x`}></i>
                  </div>

                  <h5 className="mb-3">
                    {service.title}
                  </h5>

                  <p>
                    Erat ipsum justo amet duo et elitr dolor, est duo duo
                    eos lorem sed diam stet diam sed stet lorem.
                  </p>

                  <Link
                    className="btn px-3 mt-auto mx-auto"
                    to="/service"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div
            className="section-title position-relative text-center mb-5 pb-2 wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <h6 className="position-relative d-inline text-primary ps-4">
              Our Projects
            </h6>

            <h2 className="mt-2">
              Recently Launched Projects
            </h2>
          </div>

          <div className="row g-4">
            {projects.map((num, index) => (
              <div
                className="col-lg-4 col-md-6 portfolio-item wow zoomIn"
                data-wow-delay={`${(index % 3) * 0.2 + 0.1}s`}
                key={num}
              >
                <div className="position-relative rounded overflow-hidden">
                  <img
                    className="img-fluid w-100"
                    src={`/img/portfolio-${num}.jpg`}
                    alt={`Project ${num}`}
                  />

                  <div className="portfolio-overlay">
                    <a
                      className="btn btn-light"
                      href={`/img/portfolio-${num}.jpg`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fa fa-plus fa-2x text-primary"></i>
                    </a>

                    <div className="mt-auto">
                      <small className="text-white">
                        <i className="fa fa-folder me-2"></i>
                        Web Design
                      </small>

                      <Link
                        className="h5 d-block text-white mt-1 mb-0"
                        to="/project"
                      >
                        Project Name {num}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div
                className="section-title position-relative text-center mb-5 pb-2 wow fadeInUp"
                data-wow-delay="0.1s"
              >
                <h6 className="position-relative d-inline text-primary ps-4">
                  Contact Us
                </h6>

                <h2 className="mt-2">
                  Contact For Any Query
                </h2>
              </div>

              <div className="wow fadeInUp" data-wow-delay="0.3s">
                <h4 className="text-center mb-4">
                  Receive messages instantly with our PHP and Ajax contact
                  form - available in the{" "}
                  <a
                    href="https://htmlcodex.com/downloading/?item=2059"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pro Version
                  </a>{" "}
                  only.
                </h4>

                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          placeholder="Your Name"
                          required
                        />

                        <label htmlFor="name">
                          Your Name
                        </label>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Your Email"
                          required
                        />

                        <label htmlFor="email">
                          Your Email
                        </label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="subject"
                          placeholder="Subject"
                          required
                        />

                        <label htmlFor="subject">
                          Subject
                        </label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          className="form-control"
                          placeholder="Leave a message here"
                          id="message"
                          style={{ height: "150px" }}
                          required
                        ></textarea>

                        <label htmlFor="message">
                          Message
                        </label>
                      </div>
                    </div>

                    <div className="col-12">
                      <button
                        className="btn btn-primary w-100 py-3"
                        type="submit"
                      >
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
