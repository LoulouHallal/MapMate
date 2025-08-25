import styles from "./Sidebar.module.css";
import Logo from "./Logo";
import AppNav from "./AppNav";
import { Outlet } from "react-router-dom";
//import { Outlet } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className={styles.Sidebar}>
      <Logo />
      <AppNav />
      <Outlet />
      <footer className={styles.footer}>
        <p className={styles.copyright}></p>
        <p>List of cities</p>
        &copy; Copyright {new Date().getFullYear()} by Worldwise Inc.
      </footer>
    </div>
  );
}
