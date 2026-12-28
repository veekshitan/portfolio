import React from "react";
import "./Skills.css";
import SkillSection from "./SkillSection";
import { technicalSkills } from "../../portfolio";
import { Fade } from "react-reveal";

export default function Skills(props) {
  const theme = props.theme;
  return (
    <div className="main" id="skills">
      <div className="skills-header-div">
        <Fade bottom duration={2000} distance="20px">
          <h1 className="skills-header" style={{ color: theme.text }}>
            What I Do?
          </h1>
        </Fade>
      </div>
      <SkillSection theme={theme} />
      <Fade bottom duration={2000} distance="20px">
        <div className="technical-skills">
          <h1 className="skills-heading" style={{ color: theme.text }}>
            {technicalSkills.title}
          </h1>
          <ul className="technical-skills-list">
            {technicalSkills.categories.map((category) => (
              <li key={category.name} style={{ color: theme.secondaryText }}>
                <strong style={{ color: theme.text }}>{category.name}:</strong>{" "}
                {category.items}
              </li>
            ))}
          </ul>
        </div>
      </Fade>
    </div>
  );
}
