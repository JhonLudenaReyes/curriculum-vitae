import React from "react";
import { School } from "@mui/icons-material";
import { Badge } from "react-bootstrap";
import "../rightSection/styles/RightSection.css";

const Education = () => {
  const educationData = [
    {
      title: "INGENIERÍA EN SISTEMAS (Universitaria)",
      institution: "UNIVERSIDAD ESTATAL PENÍNSULA DE SANTA ELENA",
      period: "Abr 2012 - Feb 2020",
      location: "Ecuador",
      area: "INGENIERÍA EN SISTEMAS",
      status: "Graduado"
    },
    {
      title: "ADMINISTRACIÓN DE SISTEMAS (Secundaria)",
      institution: "COLEGIO MIXTO PARTICULAR FRANK VARGAS PAZZOS",
      period: "Ene 2005 – Dic 2010",
      location: "Ecuador",
      area: "COMPUTACIÓN/INFORMÁTICA",
      status: "Graduado"
    },
    {
      title: "EDUCACIÓN BÁSICA (Primaria)",
      institution: "ESCUELA MIXTA PARTICULAR Nº 2 “EL VIGÍA”",
      period: "Ene 1998 – Dic 2004",
      location: "Ecuador",
      area: "EDUCACIÓN BÁSICA",
      status: "Graduado"
    }
  ];

  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-3 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <School />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Education
        </h4>
      </div>

      <div className="ps-2">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
              <div>
                <h5 className="fw-bold text-dark mb-0 fs-6">{item.title}</h5>
                <span className="text-primary fw-semibold small">{item.institution}</span>
              </div>
              <div className="d-flex align-items-center gap-1">
                <Badge bg="light" text="dark" className="border fw-normal">
                  {item.period}
                </Badge>
                <Badge bg="info" className="fw-semibold small">
                  {item.status}
                </Badge>
              </div>
            </div>
            <p className="text-secondary small mt-1 mb-0">
              Área de estudio: <span className="text-dark fw-medium">{item.area}</span> • {item.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
