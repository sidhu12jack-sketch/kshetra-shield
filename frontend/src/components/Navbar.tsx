import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <NavLink className="brand" to="/" onClick={close} aria-label="Kshetra Shield home">
        <span className="brand-mark">KS</span>
        <span>Kshetra Shield</span>
      </NavLink>
      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span /><span />
      </button>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/problem" onClick={close}>Problem</NavLink>
        <NavLink to="/solution" onClick={close}>Solution</NavLink>
        <NavLink to="/team" onClick={close}>Team</NavLink>
      </nav>
    </header>
  );
}
