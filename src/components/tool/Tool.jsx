import React from "react";
import { Wysiwyg } from "@mui/icons-material";
import { Col, Row, OverlayTrigger, Tooltip } from "react-bootstrap";
import "../rightSection/styles/RightSection.css";

// Imports de imágenes (se mantienen igual)
import HTML5 from "../../image/HTML5.png";
import CSS3 from "../../image/CSS3.png";
import ANGULAR from "../../image/angular-icon-logo.png";
import JAVASCRIPT from "../../image/JAVASCRIPT.png";
import REACT from "../../image/REACT.png";
import REDUX from "../../image/REDUX.png";
import MYSQL from "../../image/MYSQL.png";
import SQLSERVER from "../../image/sql-server-logo.png";
import GIT from "../../image/Git_icon.svg.png";
import GITHUB from "../../image/GitHub-logo.png";
import NPM from "../../image/NPM.png";
import Java from "../../image/JAVA.png";
import SPRING from "../../image/Spring.png";
import SPRINGBOOT from "../../image/Spring-Boot.png";
import NETCORE from "../../image/NET_Core_Logo.svg.png";
import CSHARP from "../../image/c-sharp-c-icon.png";
import REACTBOOSTRAP from "../../image/bootstrap-react-logo.jpg";
import VSCODE from "../../image/visual-studio-code-logo.png";

const Tool = () => {
  const tools = [
    { img: HTML5, name: "HTML5" },
    { img: CSS3, name: "CSS3" },
    { img: JAVASCRIPT, name: "JavaScript" },
    { img: ANGULAR, name: "Angular" },
    { img: REACT, name: "React" },
    { img: REACTBOOSTRAP, name: "React-Bootstrap" },
    { img: REDUX, name: "Redux" },
    { img: CSHARP, name: "C#" },
    { img: NETCORE, name: ".NET Core" },
    { img: Java, name: "Java" },
    { img: SPRING, name: "Spring" },
    { img: SPRINGBOOT, name: "Spring Boot" },
    { img: MYSQL, name: "MySQL" },
    { img: SQLSERVER, name: "SQL Server" },
    { img: GIT, name: "Git" },
    { img: GITHUB, name: "GitHub" },
    { img: NPM, name: "NPM" },
    { img: VSCODE, name: "VS Code" },
  ];

  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <Wysiwyg />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Tools & Tech Stack
        </h4>
      </div>

      <Row xs={3} sm={4} md={6} className="g-3">
        {tools.map((tool, index) => (
          <Col key={index}>
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip id={`tooltip-${index}`}>{tool.name}</Tooltip>}
            >
              <div className="tool-card shadow-sm border-0">
                <img src={tool.img} alt={tool.name} />
              </div>
            </OverlayTrigger>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Tool;
