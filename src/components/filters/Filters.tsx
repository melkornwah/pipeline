import { filtersProps } from "../../types/types";

import "./filters.css";

const filtersList = ["All", "Applied", "Interview", "Offer", "Rejected"];

const Filters = ({ selectedFilter, setSelectedFilter }: filtersProps) => {
  return (
    <ul className="filters">
      {
        filtersList.map((label) => (
          <li
            key={label}
            className={`filters__item${label === selectedFilter ? " filters__item_active" : ""}`}
          >
            <button
              className="filters__label"
              onClick={() => {
                setSelectedFilter(label);
              }}
              aria-label={`Filter set ${label}`}
            >
              {label}
            </button>
          </li>
        ))
      }
    </ul>
  );
};

export default Filters;
