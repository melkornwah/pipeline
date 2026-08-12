import "./stats.css";

import { statsProps } from "../../types/types";

const Stats = ({ getStats }: statsProps) => {
  return (
    <ul className="stats">
      <li className="stats__item">
        <p className="stats__value">{getStats("Applied")}</p>
        <p className="stats__label">Applied</p>
      </li>
      <li className="stats__item">
        <p className="stats__value">{getStats("Interview")}</p>
        <p className="stats__label">Interviewing</p>
      </li>
      <li className="stats__item">
        <p className="stats__value">{getStats("Offer")}</p>
        <p className="stats__label">Offers</p>
      </li>
      <li className="stats__item">
        <p className="stats__value">{getStats("Rejected")}</p>
        <p className="stats__label">Rejected</p>
      </li>
    </ul>
  );
};

export default Stats;
