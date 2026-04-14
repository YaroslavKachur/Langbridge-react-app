import { Link } from "react-router-dom";
import './css/toggle-button.css'
import './css/nav.css'
import './css/settings.css'

export default function Nav() {
    return (
        <div className="header">
            <div>
            <Link to="/"><img src="/src/svg/Logo.svg" alt="Logo" /></Link>
            </div>
            <nav className="nav">
                <Link to="/" className="link">Home</Link>
                <Link to="/test" className="link">Test</Link>
                <Link to="/game" className="link">Game</Link>
                <Link to="/auth" className="link">Sign up</Link>
            </nav>

            <div className="settings">
                <div>
                    {/*language switch*/}
                    <button className="language-switch">
                        <img src="/src/svg/language.svg" alt="language-changer" />
                    </button>
                </div>

                <div className="toggle-container"> 

                    <img src="/src/svg/Sun.svg" alt="sun" />

                    {/* light mode/black mode */}
                    <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span> 
                    </label>

                    <img src="/src/svg/Moon Symbol.svg" alt="moon" />

                </div>
            </div>
        </div>
    )
}