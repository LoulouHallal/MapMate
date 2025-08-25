import { NavLink } from "react-router-dom";
import styles from "./PageNav.module.css";
import Logo from "./Logo";

export default function PageNav() {
  return (
    <div>
      <nav className={styles.nav}>
        <div>
          <Logo />
        </div>
        <ul>
          <li>
            <NavLink to="/Pricing"> Pricing </NavLink>
          </li>
          <li>
            <NavLink to="/Product"> Product </NavLink>
          </li>
          <li>
            <NavLink to="/Login" className={styles.ctaLink}>
              {" "}
              Login{" "}
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
