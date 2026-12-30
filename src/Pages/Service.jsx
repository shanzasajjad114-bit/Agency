import React from "react";
import { Link } from "react-router-dom";

function Service() {
  const services = [
    "SEO Optimization",
    "Web Design",
    "Social Media Marketing",
    "Email Marketing",
    "PPC Advertising",
    "App Development",
  ];

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="text-center mb-5">
            <h6 className="text-primary">Our Services</h6>
            <h2>What Solutions We Provide</h2>
          </div>

          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-lg-4 col-md-6" key={service}>
                <div className="service-item text-center rounded p-4">
                  <h5 className="mb-3">{service}</h5>

                  <p>
                    We provide professional {service.toLowerCase()} services
                    for your business.
                  </p>

                  <Link to="/contact" className="btn btn-primary">
                    Contact Us
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Service;