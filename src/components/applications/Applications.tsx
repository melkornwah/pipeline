import { useState } from "react";

import ApplicationItem from "../application-item/ApplicationItem";
import Filters from "../filters/Filters";

import { ApplicationsProps } from "../../types/types";

import "./applications.css";

const Applications = ({ applicationsList, handleEditClick }: ApplicationsProps) => {
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <div className="applications">
      <Filters selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <div className="applications__container">
        <div className="applications__header-list">
          <p className="applications__header">Company</p>
          <p className="applications__header">Date applied</p>
          <p className="applications__header">Status</p>
          <p className="applications__header">Notes</p>
        </div>
        <ul className="applications__list">
          {
            applicationsList.filter(
              ({ status }) => status === selectedFilter || selectedFilter === "All").map((application) => (
                <ApplicationItem key={application.id} {...application} handleEditClick={handleEditClick} />
              )
            )
          }
        </ul>
      </div>
    </div>
  );
};

export default Applications;
