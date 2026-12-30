import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message form has been submitted!");
  };

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="text-center mb-5">
            <h6 className="text-primary">Contact Us</h6>
            <h2>Contact For Any Query</h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-7">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      className="form-control"
                      rows="6"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-3"
                    >
                      Send Message
                    </button>
                  </div>

                </div>
              </form>

              <div className="text-center mt-4">
                <Link to="/" className="btn btn-outline-primary">
                  Back To Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;