import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="container-fluid position-relative p-0">
        <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">

<Link to="/" className="navbar-brand p-0">
  <h1 className="m-0 fw-bold text-primary">
    <i className="fa fa-search me-2"></i>
    SEO<span className="text-dark fs-5">Master</span>
  </h1>
</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarCollapse">

            <div className="navbar-nav ms-auto py-0">
              <Link to="/" className="nav-item nav-link active">
                Home
              </Link>

              <Link to="about" className="nav-item nav-link">
                About
              </Link>

              <Link to="service" className="nav-item nav-link">
                Service
              </Link>

              <Link to="project" className="nav-item nav-link">
                Project
              </Link>

              <Link to="contact" className="nav-item nav-link">
                Contact
              </Link>
            </div>

            <button type="button" className="btn text-secondary ms-3">
              <i className="fa fa-search"></i>
            </button>

        <a
  href="https://htmlcodex.com/downloading/?item=2059"
  target="_blank"
  rel="noreferrer"
  className="btn btn-secondary text-light rounded-pill py-2 px-4 ms-3"
>
  Buy Pro Version
</a>

          </div>
        </nav>

        {/* Hero Section */}
        <div className="container-fluid py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 py-5">

              <div className="col-lg-6 text-center text-lg-start">
                <h1 className="text-white mb-4 animated zoomIn">
                  All in one SEO tool need to grow your business rapidly
                </h1>

                <p className="text-white pb-3 animated zoomIn">
                  Tempor rebum no at dolore lorem clita rebum rebum ipsum
                  rebum stet dolor sed justo kasd.
                </p>

                <Link
                  to="/contact"
                  className="btn btn-light py-sm-3 px-sm-5 rounded-pill me-3 animated slideInLeft"
                >
                  Free Quote
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-outline-light py-sm-3 px-sm-5 rounded-pill animated slideInRight"
                >
                  Contact Us
                </Link>
              </div>

              <div className="col-lg-6 text-center text-lg-start">
                <img
                  className="img-fluid"
                  src="/img/hero.png"
                  alt="SEO Hero"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
