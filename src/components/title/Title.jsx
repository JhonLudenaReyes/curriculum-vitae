import React from "react";
import LogoCurriculum from "../../image/JhonLudena.jpeg";
import "./styles/Title.css";

const Title = () => {
  return (
    <div className="text-center mb-4 pt-2">
      <div className="d-inline-block mb-3">
        <img
          src={LogoCurriculum}
          className="rounded-circle shadow border border-3 border-secondary profile-img-modern"
          alt="Jhon Ludeña"
        />
      </div>
      <h2 className="text-white fw-bold mb-1 text-uppercase fs-3">
        Jhon <span className="text-info">Ludeña</span>
      </h2>
      <div className="d-inline-block px-3 py-1 mt-1 border-top border-bottom border-secondary text-info text-uppercase small fw-semibold sidebar-title-badge">
        Software Engineer
      </div>
    </div>
  );
};

export default Title;
