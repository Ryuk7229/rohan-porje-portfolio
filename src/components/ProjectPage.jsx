import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getProjectBySlug,
  getAllProjects,
  projectFrameworks,
  caseStudyEnhancements,
} from "../data/projects";

import "./ProjectPage.css";

const ProjectPage = () => {
  const { slug } = useParams();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [slug]);
  console.log("PROJECT PAGE SLUG:", slug);

  const project = getProjectBySlug(slug);
  const allProjects = getAllProjects();
  const framework = projectFrameworks[project?.slug];
  const enhancement = caseStudyEnhancements[project?.slug];

  if (!project) {
    return (
      <main className="project-not-found">
        <div className="project-not-found-inner">
          <span>404</span>

          <h1>PROJECT NOT FOUND.</h1>

          <p>
            The project you are looking for does not exist or may have been
            moved.
          </p>

          <Link to="/projects">← Back to Projects</Link>
        </div>
      </main>
    );
  }

  const currentIndex = allProjects.findIndex(
    (item) => item.slug === project.slug,
  );

  const previousProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null;

  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  return (
    <main className="project-page">
      {/* =====================================================
          PROJECT HEADER
      ====================================================== */}

      <section className="project-hero">
        <div className="project-hero-top">
          <Link to="/projects" className="project-back">
            ← Back to Projects
          </Link>

          <span className="project-number">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(allProjects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="project-hero-content">
          <div className="project-hero-meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <div className="project-label">{project.label}</div>

          <h1>{project.title}</h1>

          <p className="project-hero-description">
            {project.heroSummary || project.shortDescription}
          </p>
        </div>

        {/* =================================================
            PROJECT HERO / BANNER IMAGE
        ================================================== */}

        <div className="project-hero-image">
          {project.heroVideo ? (
            <video
              src={project.heroVideo}
              poster={project.heroImage}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : project.heroImage ? (
            <img src={project.heroImage} alt={`${project.title} project`} />
          ) : (
            <div className="project-image-placeholder">
              <span>PROJECT HERO IMAGE</span>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          PROJECT INFORMATION
      ====================================================== */}

      <section className="project-info-section">
        <div className="project-info-grid">
          <div className="project-info-intro">
            <span className="project-section-label">PROJECT OVERVIEW</span>

            <h2>
              Designing experiences
              <br />
              with purpose.
            </h2>
          </div>

          <div className="project-info-content">
            <p>{project.description}</p>
          </div>
        </div>

        <div className="project-details-grid">
          <div className="project-detail">
            <span>ROLE</span>
            <strong>{project.role}</strong>
          </div>

          <div className="project-detail">
            <span>CATEGORY</span>
            <strong>{project.category}</strong>
          </div>

          <div className="project-detail">
            <span>YEAR</span>
            <strong>{project.year}</strong>
          </div>

          <div className="project-detail">
            <span>TOOLS</span>
            <strong>{project.tools?.join(" • ")}</strong>
          </div>
        </div>
      </section>

      {/* =====================================================
          CHALLENGE + APPROACH
      ====================================================== */}

      <section className="project-story-section">
        <div className="project-story-grid">
          <div className="project-story-card">
            <span className="project-section-label">01 — THE CHALLENGE</span>

            <h2>The challenge.</h2>

            <p>{project.challenge}</p>
          </div>

          <div className="project-story-card">
            <span className="project-section-label">02 — THE APPROACH</span>

            <h2>The approach.</h2>

            <p>{project.approach}</p>
          </div>
        </div>
      </section>

      {/* =====================================================
          EXPERIENCE STRATEGY: PERSONA, IA, APPROACH & SYSTEM
      ====================================================== */}

      {framework && (
        <section className="project-strategy-section">
          <div className="project-strategy-heading">
            <span className="project-section-label">
              THE THINKING BEHIND THE EXPERIENCE
            </span>
            <h2>
              From user needs
              <br />
              to interface decisions.
            </h2>
            <p>
              How the audience, structure and visual language shaped this
              project.
            </p>
          </div>

          <div className="project-strategy-block project-persona-block">
            <div className="project-strategy-intro">
              <span className="project-section-label">03 — USER PERSONA</span>
              <h3>{framework.persona.name}</h3>
              <span className="project-strategy-tag">
                {framework.persona.type}
              </span>
              <p>{framework.persona.summary}</p>
            </div>
            <div className="project-persona-columns">
              <div>
                <h4>Goals</h4>
                <ul>
                  {framework.persona.goals.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Needs</h4>
                <ul>
                  {framework.persona.needs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Frictions</h4>
                <ul>
                  {framework.persona.friction.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="project-strategy-block project-ia-block">
            <div className="project-strategy-intro">
              <span className="project-section-label">
                04 — INFORMATION ARCHITECTURE
              </span>
              <h3>Make every next step clear.</h3>
              <p>{framework.ia.intro}</p>
            </div>
            <div className="project-ia-groups">
              {framework.ia.groups.map((group, index) => (
                <div className="project-ia-group" key={group.title}>
                  <span className="project-ia-index">0{index + 1}</span>
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="project-journey">
              <span>CORE USER JOURNEY</span>
              <p>{framework.ia.journey}</p>
            </div>
          </div>

          {enhancement && (
            <>
              <div className="project-strategy-block project-problem-block">
                <div className="project-strategy-intro">
                  <span className="project-section-label">
                    05 — PROBLEM & OBJECTIVES
                  </span>
                  <h3>What needed to become easier?</h3>
                  <p>{enhancement.problem}</p>
                  <p className="project-evidence-note">
                    {enhancement.evidenceNote}
                  </p>
                </div>
                <div className="project-enhancement-content">
                  <div className="project-enhancement-panel">
                    <span>PROJECT OBJECTIVES</span>
                    <ul>
                      {enhancement.objectives.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-enhancement-panel">
                    <span>KEY USER INSIGHTS</span>
                    <ul>
                      {enhancement.insights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="project-strategy-block project-decisions-block">
                <div className="project-strategy-intro">
                  <span className="project-section-label">
                    06 — DESIGN DECISIONS
                  </span>
                  <h3>Every choice solves a problem.</h3>
                  <p>
                    Key interface decisions, with the user need and design
                    rationale behind each one.
                  </p>
                </div>
                <div className="project-decision-list">
                  {enhancement.decisions.map((item, index) => (
                    <article className="project-decision-card" key={item.title}>
                      <span>0{index + 1}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.rationale}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="project-strategy-block project-responsive-block">
                <div className="project-strategy-intro">
                  <span className="project-section-label">
                    07 — RESPONSIVE EXPERIENCE
                  </span>
                  <h3>Designed for every context.</h3>
                  <p>
                    Responsive considerations that protect the core task across
                    screen sizes.
                  </p>
                </div>
                <div className="project-responsive-list">
                  {enhancement.responsive.map((item, index) => (
                    <div className="project-responsive-item" key={item}>
                      <span>0{index + 1}</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-strategy-block project-outcome-block">
                <div className="project-strategy-intro">
                  <span className="project-section-label">
                    08 — OUTCOME & REFLECTION
                  </span>
                  <h3>What the experience is designed to achieve.</h3>
                </div>
                <div className="project-outcome-content">
                  <p>{enhancement.outcome}</p>
                  <span>QUALITATIVE DESIGN INTENT — NOT A MEASURED KPI</span>
                </div>
              </div>
            </>
          )}

          <div className="project-strategy-block project-approach-block">
            <div className="project-strategy-intro">
              <span className="project-section-label">
                09 — DESIGN APPROACH
              </span>
              <h3>Decisions with a reason.</h3>
              <p>
                The principles that translated the project goals into practical
                interface choices.
              </p>
            </div>
            <div className="project-approach-list">
              {framework.approach.map((item, index) => (
                <article className="project-approach-item" key={item.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="project-strategy-block project-system-block">
            <div className="project-strategy-intro">
              <span className="project-section-label">10 — DESIGN SYSTEM</span>
              <h3>A consistent visual language.</h3>
              <p>{framework.system.note}</p>
            </div>
            <div className="project-system-content">
              <div className="project-palette-grid">
                {framework.system.palette.map((swatch) => (
                  <div className="project-swatch" key={swatch.name}>
                    <span
                      className="project-swatch-color"
                      style={{ backgroundColor: swatch.value }}
                    />
                    <strong>{swatch.name}</strong>
                    <code>{swatch.value}</code>
                    <small>{swatch.use}</small>
                  </div>
                ))}
              </div>
              <div className="project-system-details">
                <div className="project-system-typography">
                  <span>TYPOGRAPHY — LIVE SITE CSS SNAPSHOT</span>
                  <p className="project-system-type-note">
                    {framework.system.type}
                  </p>
                  <div className="project-type-table-wrap">
                    <table className="project-type-table">
                      <thead>
                        <tr>
                          <th>Element</th>
                          <th>Font family</th>
                          <th>Size</th>
                          <th>Weight</th>
                        </tr>
                      </thead>
                      <tbody>
                        {framework.system.typography.map((item) => (
                          <tr key={item.role}>
                            <td>{item.role}</td>
                            <td>
                              <code>{item.font}</code>
                              {item.note && <small>{item.note}</small>}
                            </td>
                            <td>{item.size}</td>
                            <td>{item.weight}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <span>CORE COMPONENTS</span>
                  <ul>
                    {framework.system.components.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>SYSTEM PRINCIPLES</span>
                  <ul>
                    {framework.system.principles.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          CASE STUDY SECTIONS
      ====================================================== */}

      {project.sections && project.sections.length > 0 && (
        <section className="project-case-study">
          {project.sections.map((section, index) => (
            <div
              key={`${section.title}-${index}`}
              className="project-case-wrapper"
            >
              {/* ===========================================
                  ARTICLE
              ============================================ */}

              <article
                className={`project-case-section ${
                  index % 2 === 1 ? "project-case-section-reverse" : ""
                }`}
              >
                {/* =========================================
                    ARTICLE CONTENT
                ========================================== */}

                <div className="project-case-content">
                  <span className="project-section-label">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2>{section.title}</h2>

                  {section.points ? (
                    <ul className="project-case-points">
                      {section.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{section.text}</p>
                  )}
                </div>

                {/* =========================================
                    MAIN ARTICLE IMAGE
                ========================================== */}

                <div className="project-case-image">
                  {section.image ? (
                    <img
                      src={section.image}
                      alt={`${project.title} - ${section.title}`}
                      className="project-main-image"
                    />
                  ) : (
                    <div className="project-image-placeholder">
                      <span>ADD IMAGE</span>
                    </div>
                  )}
                </div>
              </article>

              {/* ===========================================
                  ADDITIONAL IMAGES
                  BELOW THE ARTICLE
              ============================================ */}

              {section.images?.length > 0 && (
                <div className="project-additional-images">
                  {section.images.map((image, imageIndex) => (
                    <div className="project-additional-image" key={imageIndex}>
                      <img
                        src={image}
                        alt={`${project.title} - ${
                          section.title
                        } ${imageIndex + 2}`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* =====================================================
          SERVICES
      ====================================================== */}

      <section className="project-services-section">
        <div className="project-services-header">
          <span className="project-section-label">SERVICES</span>

          <h2>What I worked on.</h2>
        </div>

        <div className="project-services-list">
          {project.services?.map((service, index) => (
            <div className="project-service-item" key={service}>
              <span>{String(index + 1).padStart(2, "0")}</span>

              <strong>{service}</strong>

              {/* <span className="project-service-arrow arrow-icon">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 13L13 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 3H13V10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span> */}
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          OUTCOME
      ====================================================== */}

      <section className="project-outcome-section">
        <div className="project-outcome-inner">
          <span className="project-section-label">THE OUTCOME</span>

          <h2>{project.outcome}</h2>
        </div>
      </section>

      {/* =====================================================
          PREVIOUS / NEXT PROJECT
      ====================================================== */}

      <section className="project-navigation">
        {previousProject ? (
          <Link
            to={`/projects/${previousProject.slug}`}
            className="project-navigation-card"
          >
            <span>← Previous Project</span>

            <strong>{previousProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="project-navigation-card project-navigation-next"
          >
            <span>Next Project →</span>

            <strong>{nextProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      {/* <footer className="project-footer">
        <Link to="/">ROHAN PORJE</Link>

        <span>UI DEVELOPER · DESIGNER · CREATIVE TECHNOLOGIST</span>
      </footer> */}
    </main>
  );
};

export default ProjectPage;
