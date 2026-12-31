import React from "react";
import { School } from "@mui/icons-material";
import { Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../rightSection/styles/RightSection.css";

const Certificate = () => {
  const certificates = [
    {
      title: "FT EC - PROGRAMACIÓN CON JAVASCRIPT",
      date: "19/07/2021",
      hours: "40 h",
      provider: "FUNDACIÓN TELEFÓNICA MOVISTAR",
      referent: "ENRIQUE JAVIER ALVARADO LLERENA",
      link: "/curriculum-vitae/javascript-certificate",
    },
    {
      title: "FT EC - DISEÑO WEB CON HTML5 + CSS",
      date: "06/07/2021",
      hours: "30 h",
      provider: "FUNDACIÓN TELEFÓNICA MOVISTAR",
      referent: "ENRIQUE JAVIER ALVARADO LLERENA",
      link: "/curriculum-vitae/web-desing-certificate",
    },
  ];

  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <School />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Certificates
        </h4>
      </div>

      <div className="d-flex flex-column gap-4">
        {certificates.map((cert, index) => (
          <div key={index} className="p-3 rounded-3 border-start border-4 border-primary bg-light shadow-sm">
            <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
              <h5 className="fw-bold text-dark fs-6 mb-0">{cert.title}</h5>
              <Badge bg="primary" className="fw-medium">{cert.hours}</Badge>
            </div>
            
            <div className="small text-secondary mb-3">
              <div className="mb-1">
                <strong>Proveedor:</strong> {cert.provider}
              </div>
              <div className="mb-1">
                <strong>Referente:</strong> {cert.referent}
              </div>
              <div>
                <strong>Finalizado:</strong> {cert.date}
              </div>
            </div>

            <Link
              to={cert.link}
              className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold shadow-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver certificado
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
