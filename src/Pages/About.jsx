import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="section-title text-center mb-5">
            <h6 className="text-primary">About Us</h6>
            <h2>About Our Company</h2>
          </div>

          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <img
                src="/img/about.jpg"
                className="img-fluid"
                alt="About Us"
              />
            </div>

            <div className="col-lg-6">
              <h2>We Provide Best SEO Solutions</h2>
              <p>
                We provide professional SEO, web design and digital
                marketing services to help your business grow.
              </p>

              <Link to="/contact" className="btn btn-primary rounded-pill px-4">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;