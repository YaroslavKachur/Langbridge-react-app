import { useState } from "react";
import { Link } from "react-router-dom";
import './css/menu.css'

const levels = [
  { key: "a0", title: "A0 Level / A0 Niveau" },
  { key: "a1", title: "A1 Level / A1 Niveau" },
  { key: "a2", title: "A2 Level / A2 Niveau" },
  { key: "b1", title: "B1 Level / B1 Niveau" },
];

const languageRoutes = {
  English: "en",
  Deutsch: "de",
};

export default function Sidebar() {
  const [openIndex, setOpenIndex] = useState(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [language, setLanguage] = useState("English"
  );

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const langPrefix = languageRoutes[language]; // "en" oder "de"

  return (
    <div className="menu">
      <div className="section">
        Your current language: {language}
      </div>

      <div className="section">
        <button onClick={() => setLanguageOpen(!languageOpen)} className="section">
          Change language
          <span className="arrow-down" />
        </button>
      </div>

      {languageOpen && (
        <div className="dropdown">
          <div onClick={() => { setLanguage("English"); setLanguageOpen(false); }}>
            🇬🇧 English
          </div>
          <div onClick={() => { setLanguage("Deutsch"); setLanguageOpen(false); }}>
            🇩🇪 Deutsch
          </div>
        </div>
      )}

      {levels.map((level, index) => (
        <div key={index}>
          <div className={`section ${openIndex === index ? "section--open" : ""}`}>
            <button className="accordion" onClick={() => toggleAccordion(index)}>
              {level.title}
              <span className={`arrow ${openIndex === index ? "arrow--up" : "arrow--down"}`} />
            </button>
          </div>

          <div className={`content ${openIndex === index ? "content--open" : ""}`}>
            <div className="item">
              {/*  /en/a1/grammar oder /de/a1/grammar */}
              <Link to={`/${langPrefix}/${level.key}/grammar`}>
                Grammar / Grammatik
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="section">
        <Link to="/tips">Tips & Tricks</Link>
      </div>
    </div>
  );
}