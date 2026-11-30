import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectBySlug, getAllProjects } from "../data/projects";
import "./ProjectPage.css";

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 13 13 3M6 3h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ProjectPage = () => {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const project = getProjectBySlug(slug);
  const allProjects = getAllProjects();

  if (!project) {
    return (
      <main className="project-not-found">
        <div className="project-not-found-inner">
          <span>404 / PROJECT</span>
          <h1>THIS PROJECT<br />ISN'T HERE.</h1>
          <p>The page may have moved. Explore the rest of the work instead.</p>
          <Link to="/projects">Back to all projects <Arrow /></Link>
        </div>
      </main>
    );
  }

  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const previousProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;
  const sections = project.sections || [];
  const heroMedia = project.heroVideo || project.heroImage;
  const projectNumber = String(currentIndex + 1).padStart(2, "0");
  const totalProjects = String(allProjects.length).padStart(2, "0");

  return (
    <main className="project-page project-page-editorial">
      <header className="case-topbar">
        <Link to="/projects" className="case-back-link"><span>←</span> All projects</Link>
        <span className="case-topbar-mark">ROHAN PORJE <i>®</i></span>
        <span className="case-index">{projectNumber} <b>/</b> {totalProjects}</span>
      </header>

      <section className="case-hero">
        <div className="case-hero-copy">
          <div className="case-eyebrow">
            <span className="case-eyebrow-dot" />
            SELECTED WORK / {project.year}
          </div>
          <div className="case-meta-line">
            <span>{project.category}</span>
            <span>{project.label}</span>
          </div>
          <h1>{project.title}</h1>
          <div className="case-hero-bottom">
            <p>{project.heroSummary || project.shortDescription || project.description}</p>
            <div className="case-hero-cta">
              <span>SCROLL TO EXPLORE</span>
              <span className="case-scroll-icon">↓</span>
            </div>
          </div>
        </div>

        <div className="case-hero-media">
          {project.heroVideo ? (
            <video src={project.heroVideo} poster={project.heroImage} autoPlay muted loop playsInline aria-label={project.title + " project preview"} />
          ) : project.heroImage ? (
            <img src={project.heroImage} alt={project.title + " — project cover"} />
          ) : (
            <div className="case-media-placeholder"><span>PROJECT PREVIEW</span></div>
          )}
          <div className="case-media-caption">
            <span>FIG. {projectNumber}</span>
            <span>{project.title} / {project.year}</span>
          </div>
        </div>
      </section>

      <section className="case-overview" id="overview">
        <div className="case-section-heading">
          <span className="case-kicker">01 / THE BRIEF</span>
          <h2>Good work starts<br /><em>with good questions.</em></h2>
        </div>
        <div className="case-overview-body">
          <p className="case-overview-description">{project.description}</p>
          <div className="case-facts">
            <div><span>MY ROLE</span><strong>{project.role}</strong></div>
            <div><span>DISCIPLINE</span><strong>{project.category}</strong></div>
            <div><span>YEAR</span><strong>{project.year}</strong></div>
            <div><span>TOOLKIT</span><strong>{project.tools?.join(" · ")}</strong></div>
          </div>
        </div>
      </section>

      <section className="case-context">
        <div className="case-context-intro">
          <span className="case-kicker">02 / THINKING & DIRECTION</span>
          <p>From the first problem to the final experience.</p>
        </div>
        <div className="case-context-grid">
          <article className="case-context-card">
            <span className="case-card-number">A</span>
            <span className="case-card-label">THE CHALLENGE</span>
            <h3>What needed<br />to change?</h3>
            <p>{project.challenge}</p>
          </article>
          <article className="case-context-card case-context-card-accent">
            <span className="case-card-number">B</span>
            <span className="case-card-label">THE APPROACH</span>
            <h3>How I shaped<br />the solution.</h3>
            <p>{project.approach}</p>
          </article>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="case-process" id="process">
          <div className="case-process-heading">
            <div>
              <span className="case-kicker">03 / THE PROCESS</span>
              <h2>From insight<br />to <em>execution.</em></h2>
            </div>
            <p>A closer look at the decisions, details and design work behind the final experience.</p>
          </div>

          <div className="case-process-list">
            {sections.map((section, index) => (
              <article className="case-process-item" id={`case-step-${index + 1}`} key={`${section.title}-${index}`}>
                <div className="case-process-copy">
                  <div className="case-process-number">{String(index + 1).padStart(2, "0")} <span>—</span> {String(sections.length).padStart(2, "0")}</div>
                  <span className="case-process-label">PROJECT PHASE</span>
                  <h3>{section.title}</h3>
                  {section.points ? (
                    <ul className="case-process-points">
                      {section.points.map((point, pointIndex) => <li key={pointIndex}>{point}</li>)}
                    </ul>
                  ) : (
                    <p className="case-process-text">{section.text}</p>
                  )}
                </div>
                <div className="case-process-visual">
                  {section.image ? (
                    <img src={section.image} alt={project.title + " — " + section.title} loading="lazy" />
                  ) : (
                    <div className="case-media-placeholder"><span>{section.title}</span></div>
                  )}
                  <span className="case-visual-caption">{project.title} / {section.title}</span>
                </div>
                {section.images?.length > 0 && (
                  <div className="case-supporting-visuals">
                    {section.images.map((image, imageIndex) => (
                      <figure key={imageIndex}>
                        <img src={image} alt={project.title + " — " + section.title + " detail " + (imageIndex + 1)} loading="lazy" />
                        <figcaption>DETAIL {String(imageIndex + 1).padStart(2, "0")}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="case-deliverables">
        <div className="case-deliverables-heading">
          <span className="case-kicker">04 / CONTRIBUTION</span>
          <h2>What I brought<br /><em>to the table.</em></h2>
        </div>
        <div className="case-deliverables-list">
          {(project.services || []).map((service, index) => (
            <div className="case-deliverable" key={service}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{service}</strong>
              <Arrow />
            </div>
          ))}
        </div>
      </section>

      <section className="case-outcome">
        <span className="case-kicker">05 / THE RESULT</span>
        <div className="case-outcome-content">
          <span className="case-outcome-mark">“</span>
          <h2>{project.outcome}</h2>
        </div>
        <div className="case-outcome-footer">
          <span>END OF CASE STUDY</span>
          <span>{project.title} / {project.year}</span>
        </div>
      </section>

      <nav className="case-project-nav" aria-label="Project navigation">
        {previousProject ? (
          <Link to={`/projects/${previousProject.slug}`} className="case-nav-card">
            <span>← PREVIOUS PROJECT</span>
            <strong>{previousProject.title}</strong>
          </Link>
        ) : <div />}
        {nextProject ? (
          <Link to={`/projects/${nextProject.slug}`} className="case-nav-card case-nav-next">
            <span>NEXT PROJECT →</span>
            <strong>{nextProject.title}</strong>
          </Link>
        ) : <div />}
      </nav>
    </main>
  );
};

export default ProjectPage;
