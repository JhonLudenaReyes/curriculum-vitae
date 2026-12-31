import React from "react";
import { AssuredWorkload } from "@mui/icons-material";
import { Badge } from "react-bootstrap";
import "../rightSection/styles/RightSection.css";

const WorkExperience = () => {
  const experiences = [
    {
      company: "IROUTE SOLUTIONS",
      role: "FULL STACK DEVELOPER & SQL SPECIALIST",
      period: "Jul 2026 - Oct 2026",
      location: "Ecuador",
      highlights: [
        {
          title: "Optimización de Base de Datos",
          desc: "Refactoricé procedimientos almacenados críticos en Sybase ASE 16 reemplazando cursores por consultas orientadas a conjuntos (Set-Based), mejorando significativamente los tiempos de respuesta y reduciendo el consumo de memoria/disco en procesos batch.",
        },
        {
          title: "Modernización de T-SQL",
          desc: "Estandaricé la sintaxis SQL de múltiples motores de procesamiento a relacional explícito (INNER JOIN / LEFT JOIN), incrementando la mantenibilidad del código y previniendo productos cartesianos en consultas complejas.",
        },
        {
          title: "Integración Contable y Financiera",
          desc: "Diseñé y mantuve la lógica de extracción diaria para saldos, sobregiros, cartera en suspenso e instrumentos de pago de Cuentas Corrientes y Ahorros en sistemas del sector financiero.",
        },
        {
          title: "Manejo Eficiente de Grandes Volúmenes de Datos",
          desc: "Optimicé estructuras temporales y planes de ejecución (Query Execution Plans) mediante estrategias de indexación clustered y procesamiento por lotes para el manejo masivo de transacciones.",
        },
      ],
    },
    {
      company: "VIAMATICA",
      role: "FULL STACK DEVELOPER",
      period: "Jul 2022 - Ene 2023",
      location: "Ecuador",
      highlights: [
        {
          title: "Arquitectura Backend",
          desc: "Diseñé e implementé arquitecturas de Backend robustas utilizando Java con el framework Spring Boot, asegurando un flujo de datos eficiente bajo el patrón MVC.",
        },
        {
          title: "Interfaces Reactivas",
          desc: "Desarrollé interfaces de usuario modernas y reactivas mediante Angular, optimizando la experiencia estética y funcional con la librería de componentes PrimeNG.",
        },
        {
          title: "Servicios REST",
          desc: "Aseguré la interoperabilidad de los sistemas mediante el consumo y creación de servicios REST, facilitando la integración de múltiples módulos de software.",
        },
        {
          title: "Control de Versiones",
          desc: "Gestioné el ciclo de vida del código y la colaboración técnica utilizando Git para el control de versiones.",
        },
      ],
    },
    {
      company: "CODEWAY",
      role: "FRONTEND DEVELOPER",
      period: "Feb 2020 - Mar 2021",
      location: "Ecuador",
      highlights: [
        {
          title: "Desarrollo Frontend React",
          desc: "Lideré el desarrollo de sistemas web dinámicos utilizando React, enfocándome en la creación de componentes reutilizables y de alto rendimiento.",
        },
        {
          title: "Gestión de Estado",
          desc: "Implementé una gestión de estado centralizada y predecible mediante Redux, mejorando la mantenibilidad de aplicaciones complejas.",
        },
        {
          title: "Entornos y Bundling",
          desc: "Configuré entornos de desarrollo avanzados utilizando Webpack para el empaquetado de módulos y Babel para garantizar la compatibilidad con navegadores antiguos.",
        },
        {
          title: "Diseño Responsivo",
          desc: "Integré estilos responsivos con React-Bootstrap, garantizando una visualización óptima en diversos dispositivos y resoluciones.",
        },
      ],
    },
  ];

  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-3 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <AssuredWorkload />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Work Experience
        </h4>
      </div>

      <div className="ps-2">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
              <div>
                <h5 className="fw-bold text-dark mb-0 fs-6">{exp.role}</h5>
                <span className="text-primary fw-semibold small">{exp.company}</span>
              </div>
              <div className="d-flex align-items-center gap-1">
                <Badge bg="light" text="dark" className="border fw-normal">
                  {exp.period}
                </Badge>
                <Badge bg="light" text="secondary" className="border fw-normal">
                  {exp.location}
                </Badge>
              </div>
            </div>

            <ul className="text-secondary small ps-3 mt-2 mb-0 d-flex flex-column gap-1">
              {exp.highlights.map((h, hIdx) => (
                <li key={hIdx}>
                  <strong className="text-dark">{h.title}:</strong> {h.desc}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
