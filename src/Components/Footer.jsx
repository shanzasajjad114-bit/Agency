import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <div className="container-fluid bg-primary text-light footer mt-5 pt-5 wow fadeIn">
        <div className="container py-5 px-lg-5">
          <div className="row g-5">

            {/* Get In Touch */}
            <div className="col-md-6 col-lg-3">
              <h5 className="text-white mb-4">Get In Touch</h5>

              <p>
                <i className="fa fa-map-marker-alt me-3"></i>
                123 Street, New York, USA
              </p>

              <p>
                <i className="fa fa-phone-alt me-3"></i>
                +012 345 67890
              </p>

              <p>
                <i className="fa fa-envelope me-3"></i>
                info@example.com
              </p>

              <div className="d-flex pt-2">
                <a className="btn btn-outline-light btn-social me-2" href="https://twitter.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-twitter"></i>
                </a>

                <a className="btn btn-outline-light btn-social me-2" href="https://facebook.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a className="btn btn-outline-light btn-social me-2" href="https://youtube.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-youtube"></i>
                </a>

                <a className="btn btn-outline-light btn-social me-2" href="https://instagram.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>

                <a className="btn btn-outline-light btn-social" href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Popular Links */}
            <div className="col-md-6 col-lg-3">
              <h5 className="text-white mb-4">Popular Link</h5>

              <Link className="btn btn-link" to="/about">About Us</Link>
              <Link className="btn btn-link" to="/contact">Contact Us</Link>
              <Link className="btn btn-link" to="/about">Privacy Policy</Link>
              <Link className="btn btn-link" to="/about">Terms & Condition</Link>
              <Link className="btn btn-link" to="/about">Career</Link>
            </div>

            {/* Project Gallery */}
            <div className="col-md-6 col-lg-3">
              <h5 className="text-white mb-4">Project Gallery</h5>

              <div className="row g-2">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <div className="col-4" key={num}>
                    <img
                      className="img-fluid"
                      src={`/img/portfolio-${num}.jpg`}
                      alt={`Project ${num}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-md-6 col-lg-3">
              <h5 className="text-white mb-4">Newsletter</h5>

              <p>
                Lorem ipsum dolor sit amet elit. Phasellus nec pretium mi.
                Curabitur facilisis ornare velit non vulpu.
              </p>

              <div className="position-relative w-100 mt-3">
                <input
                  className="form-control border-0 rounded-pill w-100 ps-4 pe-5"
                  type="email"
                  placeholder="Your Email"
                  style={{ height: "48px" }}
                />

                <button
                  type="button"
                  className="btn shadow-none position-absolute top-0 end-0 mt-1 me-2"
                >
                  <i className="fa fa-paper-plane text-primary fs-4"></i>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="container px-lg-5">
          <div className="copyright">
            <div className="row">

              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                &copy;{" "}
                <Link className="border-bottom" to="/">
                  Your Site Name
                </Link>
                , All Right Reserved.

                <br />

                Designed By{" "}
                <a
                  className="border-bottom text-white"
                  href="https://htmlcodex.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  HTML Codex
                </a>
              </div>

              <div className="col-md-6 text-center text-md-end">
                <div className="footer-menu">
                  <Link to="/">Home</Link>
                  <Link to="/about">Cookies</Link>
                  <Link to="/contact">Help</Link>
                  <Link to="/contact">FAQs</Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
