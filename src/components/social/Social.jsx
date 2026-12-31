import React from "react";
import {
  GitHub,
  LinkedIn,
  Facebook,
  Instagram,
  Twitter,
} from "@mui/icons-material";
import "../info/styles/Info.css";

const Social = () => {
  const socialLinks = [
    {
      icon: <GitHub fontSize="small" />,
      platform: "GitHub",
      display: "JhonLudenaReyes",
      url: "https://github.com/JhonLudenaReyes",
    },
    {
      icon: <LinkedIn fontSize="small" />,
      platform: "LinkedIn",
      display: "jhon-ludeña-reyes",
      url: "https://www.linkedin.com/in/jhon-jefferson-ludeña-reyes-847307195",
    },
    {
      icon: <Facebook fontSize="small" />,
      platform: "Facebook",
      display: "JhonLudena",
      url: "https://facebook.com",
    },
    {
      icon: <Instagram fontSize="small" />,
      platform: "Instagram",
      display: "JhonLudena",
      url: "https://instagram.com",
    },
    {
      icon: <Twitter fontSize="small" />,
      platform: "Twitter",
      display: "JhonLudena",
      url: "https://twitter.com",
    },
  ];

  return (
    <div className="mb-4">
      <h6 className="text-uppercase fw-bold text-light border-bottom border-secondary pb-1 mb-3 letter-spacing-1">
        Social
      </h6>
      <div className="d-flex flex-column gap-3">
        {socialLinks.map((item, idx) => (
          <div key={idx} className="d-flex align-items-center gap-3">
            <div className="sidebar-icon-box flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white text-dark shadow-sm">
              {item.icon}
            </div>
            <div className="small text-break">
              <span className="text-secondary d-block fw-semibold">{item.platform}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-light text-decoration-none info-link"
              >
                {item.display}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Social;
