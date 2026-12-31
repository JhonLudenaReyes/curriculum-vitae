import React from "react";
import { Construction } from "@mui/icons-material";
import { ProgressBar, Row, Col, Badge } from "react-bootstrap";
import "../rightSection/styles/RightSection.css";

const Skill = () => {
  const progressSkills = [
    { name: "Software Developer", value: 90, variant: "primary" },
    { name: "Frontend Developer", value: 85, variant: "info" },
    { name: "Backend Developer", value: 80, variant: "primary" },
    { name: "Web Designer", value: 70, variant: "info" },
  ];

  const categories = [
    { label: "Backend", items: ["Java (Spring Boot)", "C# (.NET Core)"], variant: "bg-primary-subtle text-primary" },
    { label: "Frontend", items: ["Angular", "React", "Redux", "JavaScript", "TypeScript"], variant: "bg-info-subtle text-info" },
    { label: "Databases", items: ["MySQL", "SQL Server", "Oracle", "PostgreSQL"], variant: "bg-success-subtle text-success" },
    { label: "Tools", items: ["Git", "GitHub", "Swagger", "NPM", "Webpack", "Docker"], variant: "bg-dark-subtle text-dark" },
  ];

  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <Construction />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Skills & Expertise
        </h4>
      </div>

      <Row className="mb-4">
        {progressSkills.map((skill, idx) => (
          <Col md={6} key={idx} className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <span className="small fw-bold text-secondary">{skill.name}</span>
              <span className="small fw-bold text-primary">{skill.value}%</span>
            </div>
            <ProgressBar 
              now={skill.value} 
              variant={skill.variant} 
              style={{ height: '8px' }} 
              className="rounded-pill"
            />
          </Col>
        ))}
      </Row>

      <div className="d-flex flex-column gap-3">
        {categories.map((cat, idx) => (
          <div key={idx}>
            <span className="text-uppercase fw-bold small text-muted mb-2 d-block letter-spacing-1" style={{ fontSize: '0.7rem' }}>
              {cat.label}
            </span>
            <div className="d-flex flex-wrap gap-2">
              {cat.items.map((item, iIdx) => (
                <Badge key={iIdx} bg="none" className={`border-0 rounded-pill px-3 py-2 fw-medium ${cat.variant}`}>
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;
