import Edit from "../../assets/Edit";
import "./application-item.css";

import { ApplicationItemProps } from "../../types/types";

const ApplicationItem = (application: ApplicationItemProps) => {
  const { company, position, date, status, notes, handleEditClick } = application;

  return (
    <li className="applications__item">
      <div className="applications__place">
        <h2 className="applications__company">{company}</h2>
        <p className="applications__position">{position}</p>
      </div>
      <p className="applications__date">
        {date}
      </p>
      <div className="applications__status">
        <span className={`status-pill status-pill_${status.toLowerCase()}`}>{status}</span>
      </div>
      <p className="applications__notes">
        {notes}
      </p>
      <button
        className="application__edit"
        onClick={() => handleEditClick(application)}
        aria-label="Edit application"
      >
        <Edit />
      </button>
    </li>
  );
};

export default ApplicationItem;
