import React from "react";
import { projectUxData } from "../data/projectUxData";
import "./ProjectUxSections.css";

const ProjectUxSections = ({ slug }) => {
  const data = projectUxData[slug];
  if (!data) return null;

  return (
    <section className="project-ux-documentation" aria-label="UX documentation">
      <div className="project-ux-heading">
        <span className="project-section-label">UX DOCUMENTATION</span>
        <h2>Behind the experience.</h2>
        <p>Four layers that explain the thinking, structure and visual language behind this project.</p>
      </div>

      <section className="project-ux-block">
        <div className="project-ux-block-heading">
          <span>01 / FOUNDATIONS</span>
          <h3>Design system</h3>
          <p>{data.system.note}</p>
        </div>
        <div className="project-ux-system">
          <div className="project-ux-panel">
            <span className="project-ux-kicker">COLOUR PALETTE</span>
            <div className="project-ux-swatches">
              {data.system.colors.map(([name, hex]) => (
                <div className="project-ux-swatch" key={name}>
                  <span className="project-ux-swatch-color" style={{ backgroundColor: hex }} />
                  <strong>{name}</strong>
                  <small>{hex}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="project-ux-panel">
            <span className="project-ux-kicker">TYPOGRAPHY</span>
            <h4 className="project-ux-type-sample">Aa</h4>
            <p>{data.system.type}</p>
            <small>{data.system.scale}</small>
          </div>
          <div className="project-ux-panel">
            <span className="project-ux-kicker">LAYOUT & SPACING</span>
            <p>{data.system.spacing}</p>
          </div>
          <div className="project-ux-panel">
            <span className="project-ux-kicker">REUSABLE COMPONENTS</span>
            <div className="project-ux-tags">
              {data.system.components.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="project-ux-block">
        <div className="project-ux-block-heading">
          <span>02 / STRUCTURE</span>
          <h3>Information architecture</h3>
          <p>{data.ia.intro}</p>
        </div>
        <div className="project-ux-ia-grid">
          {data.ia.groups.map(([heading, ...items], index) => (
            <div className="project-ux-ia-step" key={heading}>
              <span className="project-ux-step-number">{String(index + 1).padStart(2, "0")}</span>
              <h4>{heading}</h4>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="project-ux-flow">
          <span className="project-ux-kicker">KEY USER FLOW</span>
          <p>{data.ia.flow}</p>
        </div>
      </section>

      <section className="project-ux-block">
        <div className="project-ux-block-heading">
          <span>03 / AUDIENCE</span>
          <h3>User persona</h3>
          <p>{data.persona.context}</p>
        </div>
        <div className="project-ux-persona">
          <div className="project-ux-persona-title">
            <span className="project-ux-kicker">PRIMARY AUDIENCE PROFILE</span>
            <h4>{data.persona.name}</h4>
            <span className="project-ux-persona-note">Illustrative persona</span>
          </div>
          <div className="project-ux-persona-column">
            <h5>Goals & motivations</h5>
            <ul>{data.persona.goals.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="project-ux-persona-column">
            <h5>Needs</h5>
            <ul>{data.persona.needs.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="project-ux-persona-friction">
            <span className="project-ux-kicker">KEY FRICTION</span>
            <p>{data.persona.friction}</p>
          </div>
        </div>
      </section>

      <section className="project-ux-block project-ux-approach-block">
        <div className="project-ux-block-heading">
          <span>04 / DECISIONS</span>
          <h3>Design approach</h3>
          <p>{data.approach.principle}</p>
        </div>
        <div className="project-ux-decisions">
          {data.approach.decisions.map((item, index) => (
            <div className="project-ux-decision" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
        <div className="project-ux-result">
          <span className="project-ux-kicker">DESIGN INTENT</span>
          <p>{data.approach.result}</p>
        </div>
      </section>
    </section>
  );
};

export default ProjectUxSections;
