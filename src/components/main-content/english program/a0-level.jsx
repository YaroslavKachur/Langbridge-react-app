import { useState } from "react";

const alphabet = [
  "Aa","Bb","Cc","Dd","Ee","Ff",
  "Gg","Hh","Ii","Jj","Kk","Ll",
  "Mm","Nn","Oo", "Pp", "Qq", "Rr","Ss","Tt",
  "Uu","Vv","Ww","Xx","Yy","Zz",
];

function LetterButton({ letter }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        border: "none",
        background: hovered ? "#d4f0a0" : "#efefef",
        fontSize: "1rem",
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
        transform: hovered ? "scale(1.1)" : "scale(1)",
        transition: "background 0.2s, transform 0.15s",
        boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)"
      }}
    >
      {letter}
    </button>
  );
}

export default function GrammarA0() {
  return (
    <section style={{
      backgroundColor: "#F9F9F9",
      height: "640px",
      width: "1072px",
      borderRadius: "25px",
      border: `solid 1px rgba(0, 0, 0, 0.3)`,
      overflowY: "auto",
      padding: "10px",
    }}>

      <div style={{ background: "#b2f07a", borderRadius: "20px", padding: "14px" }}>
        <div style={{ background: "#fff", borderRadius: "14px", padding: "24px 28px" }}>

          <h1 style={{ textAlign: "center", fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px" }}>
            Grammar A0
          </h1>

          {/* Alphabet */}
          <section style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "12px" }}>Alphabet :</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {alphabet.map((l) => <LetterButton key={l} letter={l} />)}
            </div>
          </section>

          {/* Basic sentence idea */}
          <section>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "12px" }}>Basic sentece idea :</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", fontSize: "0.92rem", lineHeight: 1.7 }}>

              <div>
                <p>A sentence = one idea.</p>
                <p>We use this:</p>
                <p style={{ fontWeight: 600 }}>I + verb + thing</p>
                <p style={{ fontWeight: 600 }}>Ich + verb + etwas</p>
                <p style={{ fontWeight: 700, marginTop: "10px" }}>Examples</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I eat apples<br /><span style={{ color: "#555", fontStyle: "italic", fontSize: "0.87rem" }}>Ich esse Äpfel</span></li>
                  <li>I like tea<br /><span style={{ color: "#555", fontStyle: "italic", fontSize: "0.87rem" }}>Ich mag den Tee</span></li>
                  <li>I see a dog<br /><span style={{ color: "#555", fontStyle: "italic", fontSize: "0.87rem" }}>Ich sehe einen Hund</span></li>
                </ul>
              </div>

              <div>
                <p style={{ fontWeight: 700 }}>Parts</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I / You / He / She / We / They → <em>who</em></li>
                  <li>verb → action (eat, like, see)</li>
                  <li>thing → object (apple, tea, dog)</li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: "10px" }}>Important</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>We always need a verb</li>
                  <li>Word order is important:</li>
                </ul>
                <div style={{ display: "inline-block", background: "#4caf50", color: "#fff", padding: "3px 14px", borderRadius: "4px", fontWeight: 600, marginTop: "6px" }}>
                  I eat apples
                </div>
                <br />
                <div style={{ display: "inline-block", background: "#f44336", color: "#fff", padding: "3px 14px", borderRadius: "4px", fontWeight: 600, marginTop: "4px" }}>
                  Eat I apples
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </section>
  );
}
