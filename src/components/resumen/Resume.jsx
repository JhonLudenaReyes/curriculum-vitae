import React from "react";
import LeftSection from "../leftSection/LeftSection";
import RightSection from "../rightSection/RightSection";
import "./styles/Resume.css";
import { Col, Container, Row } from "react-bootstrap";

const Resume = () => {
  return (
    <Container className="my-4 my-md-5">
      <div className="resume-box shadow-lg rounded-4 overflow-hidden border-0">
        <Row className="g-0">
          <Col xs={12} lg={4} className="sidebar-col">
            <LeftSection />
          </Col>
          <Col xs={12} lg={8} className="content-col">
            <RightSection />
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default Resume;
