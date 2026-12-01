import { Link } from "react-router-dom";
import logo from "@/assets/logo_sido.png";
import "./styles.scss";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <img src={logo} alt="logo" style={{ height: "40px" }} />

      <nav className="sidebar-menu">
        <Link to="/">Dashboard</Link>
        <Link to="/help">Help</Link>
      </nav>
    </div>
  );
}