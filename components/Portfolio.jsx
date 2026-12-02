
"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "Planora",
    category: "PRODUCTIVITY · UI/UX",
    description: "A modern productivity dashboard for smarter planning.",
    image: "/images/planora-portfolio.png",
    className: "project-one"
  },
  {
    number: "02",
    title: "UserSphere",
    category: "COMMUNITY · WEB DESIGN",
    description: "A modern platform connecting people and communities.",
    image: "/images/usersphere-portfolio.png",
    className: "project-two"
  },
  {
    number: "03",
    title: "SmartCart",
    category: "E-COMMERCE · DEVELOPMENT",
    description: "A premium online shopping experience.",
    image: "/images/smartcart-portfolio.png",
    className: "project-three"
  },
  {
    number: "04",
    title: "NeonFit",
    category: "FITNESS · UI/UX",
    description: "A digital fitness platform for a stronger lifestyle.",
    image: "/images/neonfit-portfolio.png",
    className: "project-four"
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <section className="portfolio-section" id="portfolio">

      <div className="section-heading portfolio-heading">
        <div>
          <span className="section-label">SELECTED WORK</span>
          <h2>
            Made to <span>stand out.</span>
          </h2>
        </div>

        <p>
          A collection of digital experiences,
          identities and ideas created to make
          a lasting impression.
        </p>
      </div>

      <div className="portfolio-grid">

        {projects.map((project) => (
          <article
            className={`project-card ${project.className}`}
            key={project.number}
          >

            <div className="project-image">

              <Image
                src={project.image}
                alt={`${project.title} - ${project.description}`}                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />

              <span className="project-number">
                / {project.number}
              </span>

              <button
                type="button"
                className="project-overlay"
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title} design`}
              >
                <span>VIEW DESIGN</span>
                <ArrowUpRight size={24} />
              </button>

            </div>

            <div className="project-info">

              <div>
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>

              <ArrowUpRight
                className="project-arrow"
                size={25}
              />

            </div>

          </article>
        ))}

      </div>

      <div className="portfolio-bottom">
        <span>HAVE A PROJECT IN MIND?</span>

        <a href="#contact">
          LET&apos;S CREATE SOMETHING
          <ArrowUpRight size={18} />
        </a>
      </div>

      {/* IMAGE PREVIEW MODAL */}

      {selectedProject && (
        <div
          className="project-modal"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="project-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} design preview`}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close preview"
            >
              <X size={24} />
            </button>

            <div className="modal-image">
              <Image
                src={selectedProject.image}
                alt={`${selectedProject.title} full design preview`}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
              />
            </div>

            <div className="modal-info">
              <div>
                <span>{selectedProject.category}</span>
                <h3>{selectedProject.title}</h3>
              </div>

              <p>DESIGN PREVIEW</p>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}
