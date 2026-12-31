import React from "react";
import { AccountCircle } from "@mui/icons-material";
import "../rightSection/styles/RightSection.css";

const Profile = () => {
  return (
    <div className="mb-4">
      <div className="d-flex align-items-center gap-3 mb-3 pb-2 border-bottom border-2 border-primary-subtle">
        <div className="section-icon-badge bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm">
          <AccountCircle />
        </div>
        <h4 className="fw-bold text-dark text-uppercase mb-0 fs-5">
          Profile
        </h4>
      </div>
      <p className="text-secondary lh-base mb-0">
        Ingeniero en Sistemas enfocado en el desarrollo Full Stack. Especialista
        en la creación de APIs robustas y conocimientos sólidos en ecosistemas
        como <strong>Java (Spring Boot)</strong> y <strong>C# (.NET Core)</strong>. Con experiencia en la creación
        de interfaces dinámicas y escalables utilizando <strong>Angular</strong> y <strong>React/Redux</strong>.
        Cuento con habilidades avanzadas en el diseño y gestión de bases de
        datos relacionales, implementación de arquitecturas MVC, control de
        versiones con Git y documentación de APIs con Swagger.
      </p>
    </div>
  );
};

export default Profile;
