import React from "react";
import { Link } from "react-router-dom";

function Project() {
  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container px-lg-5">
          <div className="text-center mb-5">
            <h6 className="text-primary">Our Projects</h6>
            <h2>Recently Launched Projects</h2>
          </div>

          <div className="row g-4">
            {projects.map((num) => (
              <div className="col-lg-4 col-md-6" key={num}>
                <div className="portfolio-item rounded overflow-hidden">
                  <img
                    src={`/img/portfolio-${num}.jpg`}
                    className="img-fluid w-100"
                    alt={`Project ${num}`}
                  />

                  <div className="p-3">
                    <h5>Project Name {num}</h5>

                    <p>Web Design Project</p>

                    <Link to="/contact" className="btn btn-primary">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Project;