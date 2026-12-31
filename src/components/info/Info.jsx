import React from "react";
import {
  Home,
  Phone,
  PhoneAndroid,
  Email,
  LocationOn,
} from "@mui/icons-material";
import "./styles/Info.css";

const Info = () => {
  const infoItems = [
    {
      icon: <Home fontSize="small" />,
      label: "Address",
      value: "B.CENTENARIO CALLE 2 E/AVS.8-9",
    },
    {
      icon: <Phone fontSize="small" />,
      label: "Phone",
      value: "(042) - 930 355",
      href: "tel:042930355",
    },
    {
      icon: <PhoneAndroid fontSize="small" />,
      label: "CellPhone",
      value: "0962992443",
      href: "tel:0962992443",
    },
    {
      icon: <Email fontSize="small" />,
      label: "Email",
      value: "ludena.jhon.j.6392@outlook.com",
      href: "mailto:ludena.jhon.j.6392@outlook.com",
    },
    {
      icon: <LocationOn fontSize="small" />,
      label: "Location",
      value: "Salinas - Santa Elena - Ecuador",
    },
  ];

  return (
    <div className="mb-4">
      <h6 className="text-uppercase fw-bold text-light border-bottom border-secondary pb-1 mb-3 letter-spacing-1">
        Info
      </h6>
      <div className="d-flex flex-column gap-3">
        {infoItems.map((item, index) => (
          <div key={index} className="d-flex align-items-center gap-3">
            <div className="sidebar-icon-box flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white text-dark shadow-sm">
              {item.icon}
            </div>
            <div className="small text-break">
              <span className="text-secondary d-block fw-semibold">{item.label}</span>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-light text-decoration-none info-link"
                >
                  {item.value}
                </a>
              ) : (
                <span className="text-light">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Info;
