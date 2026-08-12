import "./header.css";

import { headerProps } from "../../types/types";

const Header = ({ onOpen }: headerProps) => {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__title">Pipeline</h1>
        <p className="header__subtitle">
          Track every application, one row at a time.
        </p>
      </div>
      <button className="header__button" onClick={onOpen}>
        + Add application
      </button>
    </header>
  );
};

export default Header;
