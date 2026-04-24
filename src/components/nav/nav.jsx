import { Link } from "react-router-dom";
import "./css/toggle-button.css";
import "./css/nav.css";
import "./css/settings.css";
import { useTheme } from "../ThemeContext";

export default function Nav() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="header" style={{display:"flex", justifyContent:"space-around"}}>
      <div style={{paddingTop:"5px"}}>
        <Link to="/">
          <img src="/src/svg/Logo.svg" alt="Logo" />
        </Link>
      </div>

      <nav className="nav" style={{}}>
        <Link to="/" className="link">Home</Link>
        <Link to="/test" className="link">Test</Link>
      </nav>

      <div className="settings" >
        <div className="toggle-container">
          <img src="/src/svg/Sun.svg" alt="sun" />

          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
            />
            <span className="slider"></span>
          </label>

          <img src="/src/svg/Moon Symbol.svg" alt="moon" />
        </div>
      </div>
    </div>
  );
}