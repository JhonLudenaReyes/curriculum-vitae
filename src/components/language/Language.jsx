import React from "react";
import { Public, Translate } from "@mui/icons-material";
import { Badge } from "react-bootstrap";
import "../info/styles/Info.css";

const Language = () => {
  const languages = [
    {
      icon: <Public fontSize="small" />,
      name: "English",
      level: "Basic",
      badgeVariant: "secondary",
    },
    {
      icon: <Translate fontSize="small" />,
      name: "Spanish",
      level: "Native",
      badgeVariant: "info",
    },
  ];

  return (
    <div className="mb-4">
      <h6 className="text-uppercase fw-bold text-light border-bottom border-secondary pb-1 mb-3 letter-spacing-1">
        Language
      </h6>
      <div className="d-flex flex-column gap-3">
        {languages.map((lang, idx) => (
          <div
            key={idx}
            className="d-flex align-items-center justify-content-between"
          >
            <div className="d-flex align-items-center gap-3">
              <div className="sidebar-icon-box flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white text-dark shadow-sm">
                {lang.icon}
              </div>
              <span className="text-light fw-semibold small">{lang.name}</span>
            </div>
            <Badge
              bg={lang.badgeVariant}
              className="px-2 py-1 text-uppercase fw-semibold"
              style={{ fontSize: "0.75rem" }}
            >
              {lang.level}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Language;
