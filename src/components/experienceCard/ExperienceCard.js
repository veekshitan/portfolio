import React, { Component } from "react";
import "./ExperienceCard.css";
import RichText from "../richText/RichText";
import { Fade } from "react-reveal";

function Points({ points, theme }) {
  return (
    <ul className="experience-card-points" style={{ color: theme.expTxtColor }}>
      {points.map((point, i) => (
        <li key={i}>
          <RichText text={point} />
        </li>
      ))}
    </ul>
  );
}

function CompanyLine({ experience, theme }) {
  return (
    <p className="experience-card-company" style={{ color: theme.text }}>
      <a
        href={experience["company_url"]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {experience["company"]}
      </a>
      {experience["tech"] && (
        <span className="experience-card-tech">
          {" "}
          — {experience["tech"].join(", ")}
        </span>
      )}
    </p>
  );
}

class ExperienceCard extends Component {
  render() {
    const experience = this.props.experience;
    const index = this.props.index;
    const totalCards = this.props.totalCards;
    const theme = this.props.theme;
    const description = experience["description"];
    const roles = experience["roles"];
    return (
      <div
        className="experience-list-item"
        style={{ marginTop: index === 0 ? 30 : 40 }}
      >
        <Fade left duration={2000} distance="40px">
          <div className="experience-card-logo-div">
            <img
              className="experience-card-logo"
              src={require(`../../assests/images/${experience["logo_path"]}`)}
              alt={experience["company"]}
            />
          </div>
        </Fade>
        <div className="experience-card-stepper">
          <div
            className="experience-card-stepper-dot"
            style={{ backgroundColor: theme.text }}
          />
          {index !== totalCards - 1 && (
            <div
              className="experience-card-stepper-line"
              style={{ backgroundColor: theme.headerColor }}
            />
          )}
        </div>
        <Fade right duration={2000} distance="40px">
          <div className="experience-card-wrapper">
            <div
              className="arrow-left"
              style={{ borderRight: `10px solid ${theme.highlight}` }}
            ></div>
            <div
              className="experience-card"
              style={{
                background: theme.body,
                borderLeft: `4px solid ${theme.text}`,
              }}
            >
              {roles ? (
                <div>
                  <div className="experience-card-header experience-card-header-company">
                    <CompanyLine experience={experience} theme={theme} />
                    <p
                      className="experience-card-location"
                      style={{ color: theme.secondaryText }}
                    >
                      {experience["location"]}
                    </p>
                  </div>
                  {roles.map((role) => (
                    <div key={role.title} className="experience-card-role">
                      <div className="experience-card-header">
                        <h3
                          className="experience-card-title experience-card-role-title"
                          style={{ color: theme.text }}
                        >
                          {role.title}
                        </h3>
                        <p
                          className="experience-card-duration"
                          style={{ color: theme.secondaryText }}
                        >
                          {role.duration}
                        </p>
                      </div>
                      <Points points={role.description} theme={theme} />
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="experience-card-header">
                    <h3
                      className="experience-card-title"
                      style={{ color: theme.text }}
                    >
                      {experience["title"]}
                    </h3>
                    <p
                      className="experience-card-duration"
                      style={{ color: theme.secondaryText }}
                    >
                      {experience["duration"]}
                    </p>
                  </div>
                  <div className="experience-card-header">
                    <CompanyLine experience={experience} theme={theme} />
                    <p
                      className="experience-card-location"
                      style={{ color: theme.secondaryText }}
                    >
                      {experience["location"]}
                    </p>
                  </div>
                </div>
              )}
              {description && <Points points={description} theme={theme} />}
            </div>
          </div>
        </Fade>
      </div>
    );
  }
}

export default ExperienceCard;
