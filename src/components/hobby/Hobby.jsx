import React from "react";
import {
  LibraryMusic,
  Piano,
  SportsBasketball,
  SportsEsports,
  Movie,
  SportsSoccer,
  Pool,
  LiveTv,
} from "@mui/icons-material";
import "../info/styles/Info.css";

const Hobby = () => {
  const hobbies = [
    { icon: <LibraryMusic fontSize="small" />, label: "Música" },
    { icon: <Piano fontSize="small" />, label: "Piano" },
    { icon: <SportsBasketball fontSize="small" />, label: "Básquet" },
    { icon: <SportsEsports fontSize="small" />, label: "Gaming" },
    { icon: <Movie fontSize="small" />, label: "Cine" },
    { icon: <SportsSoccer fontSize="small" />, label: "Fútbol" },
    { icon: <Pool fontSize="small" />, label: "Natación" },
    { icon: <LiveTv fontSize="small" />, label: "Series" },
  ];

  return (
    <div className="mb-2">
      <h6 className="text-uppercase fw-bold text-light border-bottom border-secondary pb-1 mb-3 letter-spacing-1">
        Hobby
      </h6>
      <div className="d-flex flex-wrap gap-2 justify-content-start">
        {hobbies.map((item, idx) => (
          <div
            key={idx}
            className="d-flex align-items-center gap-2 rounded-pill px-3 py-1 shadow-sm"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#e2e8f0",
              fontSize: "0.8rem",
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobby;
