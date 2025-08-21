import { NavLink } from "react-router-dom";

export function Header() {
  return (
    <header>
      <nav>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"about"}>About</NavLink>
        <NavLink to={"contact"}>Contact</NavLink>
        <NavLink to={'comments'}>Comments</NavLink>
      </nav>
    </header>
  );
}
