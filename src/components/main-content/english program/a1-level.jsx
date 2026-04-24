
const card = {
  background: "#fff",
  border: "1px solid #e0e0e0",
  borderRadius: "10px",
  padding: "14px 18px",
  marginBottom: "14px",
  fontSize: "0.88rem",
  lineHeight: 1.7,
};

const h3 = {
  fontWeight: 700,
  fontSize: "0.97rem",
  marginBottom: "6px",
};

const grid2 = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "14px",
};

const tag = (color) => ({
  display: "inline-block",
  background: color,
  color: "#fff",
  borderRadius: "4px",
  padding: "1px 8px",
  fontSize: "0.8rem",
  fontWeight: 600,
  marginRight: "4px",
});

const de = { color: "#c0392b",};
const en = { color: "#27ae60",  };

export default function GrammarA1() {
  return (
    <section style={{
      backgroundColor: "#F9F9F9",
      height: "640px",
      width: "1072px",
      borderRadius: "25px",
      border: "solid 1px rgba(0,0,0,0.3)",
      overflowY: "auto",
      padding: "10px",
    }}>
      <div style={{ background: "#f5e642", borderRadius: "20px", padding: "14px" }}>
        <div style={{ background: "#fff", borderRadius: "14px", padding: "24px 28px"}}>

          <h1 style={{ textAlign: "center", fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px" }}>Grammar A1</h1>

          {/* 1. Verb to be */}
          <div style={card}>
            <p style={h3}>1. Verb "to be" (am / is / are)</p>
            <div style={grid2}>
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><span style={en}>I am</span> a student.</li>
                  <li><span style={de}>Ich bin</span> ein Student.</li>
                  <li>She is happy. — <span style={de}>Sie ist glücklich.</span></li>
                </ul>
                <div style={{ marginTop: "10px", background: "#f9f9f9", borderRadius: "8px", padding: "10px" }}>
                  <p style={{ fontWeight: 700, marginBottom: "6px" }}>Verb "to be" — Forms</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "0.85rem" }}>
                    <span>I am — Ich bin</span>
                    <span style={en}>He is — Er ist</span>
                    <span style={en}>It is — Es ist</span>
                    <span>They are — Sie sind</span>
                    <span>You are — Du bist</span>
                    <span style={en}>She is — Sie ist</span>
                    <span>We are — Wir sind</span>
                  </div>
                </div>
              </div>
              <div>
                <p>You need "to be" to tell somebody, who are you / <em>Du brauchst "to be" (sein), um sich vorzustellen.</em></p>
              </div>
            </div>
          </div>

          {/* 2. Personal Pronouns */}
          <div style={card}>
            <p style={h3}>2. Personal Pronouns — I, you, he, she, it, we, they</p>
            <ul style={{ paddingLeft: "18px" }}>
              <li>🇬🇧 They are my friends.</li>
              <li>🇩🇪 Sie sind meine Freunde.</li>
            </ul>
            <p style={{ fontWeight: 700, marginTop: "8px" }}>Examples</p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", marginTop: "6px" }}>
              {[
                ["I am 16 years old", "Ich bin 16 Jahre alt", "He is my brother", "Er ist mein Bruder"],
                ["You are a good guy", "Du bist ein guter Mensch", "She is my sister", "Sie ist meine Schwester"],
                ["They are my friends", "Sie sind meine Freunde", "It is bad", "Es ist schlecht"],
                ["We are a family", "Wir sind eine Familie", "", ""],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "3px 6px" }}>{row[0]}</td>
                  <td style={{ padding: "3px 6px", color: "#555", fontStyle: "italic" }}>{row[1]}</td>
                  <td style={{ padding: "3px 6px", color: "#27ae60" }}>{row[2]}</td>
                  <td style={{ padding: "3px 6px", color: "#555", fontStyle: "italic" }}>{row[3]}</td>
                </tr>
              ))}
            </table>
          </div>

          {/* 3. Present Simple */}
          <div style={card}>
            <p style={h3}>3. Present Simple</p>
            <div style={grid2}>
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I work every day.</li>
                  <li>Ich arbeite jeden Tag.</li>
                  <li>He works in a bank.</li>
                  <li>Er arbeitet in einer Bank.</li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: "8px" }}>Important / Wichtig:</p>
                <p>he / she / it → verb + <strong>s</strong></p>
              </div>
              <div>
                <p>Present Simple is used to say what you did during the day, your daily routine, your habits.</p>
                <p style={{ marginTop: "6px", color: "#555", fontStyle: "italic" }}>Das Präsens wird verwendet, um zu beschreiben, was man im Laufe des Tages getan hat, den Tagesablauf, die Gewohnheiten.</p>
              </div>
            </div>
          </div>

          {/* 4. Questions */}
          <div style={card}>
            <p style={h3}>4. Questions (Do / Does)</p>
            <div style={grid2}>
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Do you live here? — Wohnst du hier?</li>
                  <li>Does she work? — Arbeitet sie?</li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: "8px" }}>"do"</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Do you like coffee? / Magst du Kaffee?</li>
                  <li>Do they play football? / Spielen sie Fußball?</li>
                  <li>Do we have time? / Haben wir Zeit?</li>
                </ul>
              </div>
              <div>
                <p>i / you / we / they = <strong>do</strong></p>
                <p>he / she / it = <strong>does</strong></p>
                <p style={{ fontWeight: 700, marginTop: "8px" }}>"does"</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Does he work here? / Arbeitet er hier?</li>
                  <li>Does she speak English? / Spricht sie Englisch?</li>
                  <li>Does it rain a lot? / Regnet es oft?</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 5. Negation */}
          <div style={card}>
            <p style={h3}>5. Negation (don't / doesn't)</p>
            <div style={grid2}>
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I do not (don't) like coffee. / Ich mag keinen Kaffee.</li>
                  <li>He doesn't work today. / Er arbeitet heute nicht.</li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: "8px" }}>"don't"</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I don't work today. / Ich arbeite heute nicht.</li>
                  <li>You don't like coffee. / Du magst keinen Kaffee.</li>
                  <li>They don't play football. / Sie spielen kein Fußball.</li>
                </ul>
              </div>
              <div>
                <p>i / you / we / they = <strong>don't</strong></p>
                <p>he / she / it = <strong>doesn't</strong></p>
                <p style={{ fontWeight: 700, marginTop: "8px" }}>"doesn't"</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>He doesn't work here. / Er arbeitet hier nicht.</li>
                  <li>She doesn't speak English. / Sie spricht kein Englisch.</li>
                  <li>It doesn't rain a lot. / Es regnet nicht oft.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 6 & 7 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>6. Nouns (Singular / Plural)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>🇬🇧 one book → two books</li>
                <li>🇩🇪 ein Buch → zwei Bücher</li>
              </ul>
            </div>
            <div>
              <p style={h3}>7. Articles (a / an / the)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>🇬🇧 a car, an apple, the house</li>
                <li>🇩🇪 ein Auto, ein Apfel, das Haus</li>
              </ul>
            </div>
          </div>

          {/* 8. Possessives */}
          <div style={card}>
            <p style={h3}>8. Possessives (my, your, his…)</p>
            <p>my — mein &nbsp; your — dein &nbsp; my — dein</p>
            <div style={grid2}>
              <ul style={{ paddingLeft: "18px" }}>
                <li>This is my phone. / Das ist mein Handy.</li>
                <li>This is your bag. / Das ist deine Tasche.</li>
                <li>This is his car. / Das ist sein Auto.</li>
              </ul>
              <ul style={{ paddingLeft: "18px" }}>
                <li>This is her book. / Das ist ihr Buch.</li>
                <li>This is our house. / Das ist unser Haus.</li>
                <li>This is their school. / Das ist ihre Schule.</li>
              </ul>
            </div>
          </div>

          {/* 9. Modal verb can */}
          <div style={card}>
            <p style={h3}>9. Modal verb "can"</p>
            <div style={grid2}>
              <div>
                <p style={{ fontWeight: 700 }}>can</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>He can play the guitar. / Er kann Gitarre spielen.</li>
                  <li>We can help you. / Wir können dir helfen.</li>
                  <li>They can come today. / Sie können heute kommen.</li>
                </ul>
              </div>
              <div>
                <p style={{ fontWeight: 700 }}>cannot</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I cannot swim. / Ich kann nicht schwimmen.</li>
                  <li>She can't drive. / Sie kann nicht fahren.</li>
                  <li>He can't play football. / Er kann nicht Fußball spielen.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 10 & 11 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>10. Prepositions (place & time)</p>
              <p>🇬🇧 in, on, at &nbsp; 🇩🇪 in, auf, um</p>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>IN (drinnen / innen)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I am in the room. / Ich bin im Zimmer.</li>
                <li>She is in the car. / Sie ist im Auto.</li>
              </ul>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>ON (auf einer Oberfläche)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>The book is on the table. / Das Buch ist auf dem Tisch.</li>
                <li>The phone is on the desk. / Das Handy ist auf dem Tisch.</li>
              </ul>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>AT (konkreter Ort)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I am at home. / Ich bin zu Hause.</li>
                <li>We are at the bus stop. / Wir sind an der Bushaltestelle.</li>
              </ul>
            </div>
            <div>
              <p style={h3}>11. Time & Daily Routine</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I wake up at 7. / Ich wache um 7 auf.</li>
              </ul>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>AT (genaue Zeit)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>at 7 o'clock / um 7 Uhr</li>
                <li>at night / in der Nacht</li>
              </ul>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>ON (Tage)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>on Monday / am Montag</li>
                <li>on my birthday / an meinem Geburtstag</li>
              </ul>
              <p style={{ fontWeight: 700, marginTop: "6px" }}>IN (місяці, роки)</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>in April / im April</li>
                <li>in 2025 / im Jahr 2025</li>
              </ul>
            </div>
          </div>

          {/* 12. Basic Sentence Structure */}
          <div style={card}>
            <p style={h3}>12. Basic Sentence Structure</p>
            <div style={grid2}>
              <div>
                <p>🇬🇧 <strong>English:</strong></p>
                <p><span style={{ color: "#27ae60", fontWeight: 700 }}>Subject</span> + <span style={{ color: "#e67e22", fontWeight: 700 }}>Verb</span> + Object</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>🇬🇧 I <span style={{ color: "#e67e22" }}>eat</span> pizza.</li>
                  <li>🇩🇪 Ich <span style={{ color: "#e67e22" }}>esse</span> Pizza.</li>
                </ul>
                <p style={{ marginTop: "6px" }}><strong>Verb = position 2</strong></p>
              </div>
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I drink coffee. / Ich trinke Kaffee.</li>
                  <li>He works in a bank. / Er arbeitet in einer Bank.</li>
                  <li>We watch TV. / Wir sehen fern.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
