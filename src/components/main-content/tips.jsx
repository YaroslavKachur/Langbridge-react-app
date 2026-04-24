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
  
  const trick = {
    background: "#fffbe6",
    border: "1px solid #f0d800",
    borderRadius: "8px",
    padding: "6px 12px",
    marginTop: "8px",
    fontSize: "0.83rem",
    color: "#555",
  };
  
  const tag = (color) => ({
    display: "inline-block",
    background: color,
    color: "#fff",
    borderRadius: "5px",
    padding: "1px 8px",
    fontSize: "0.75rem",
    fontWeight: 600,
    marginRight: "6px",
  });
  
  const sectionTitle = {
    textAlign: "center",
    fontSize: "1.05rem",
    fontWeight: 700,
    margin: "20px 0 10px",
    letterSpacing: "0.04em",
    color: "#333",
  };
  
  export default function TipsTricks() {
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
          <div style={{ background: "#fff", borderRadius: "14px", padding: "24px 28px" }}>
  
            <h1 style={{ textAlign: "center", fontSize: "1.4rem", fontWeight: 700, marginBottom: "4px" }}>
              Tips & Tricks
            </h1>
            <p style={{ textAlign: "center", fontSize: "0.85rem", color: "#888", marginBottom: "20px" }}>
              A0 → B1
            </p>
  
            {/* ── GRAMMAR SECTION ── */}
            <p style={sectionTitle}>📘 Grammar</p>
  
            {/* 1 & 2 */}
            <div style={{ ...card, ...grid2 }}>
              <div>
                <p style={h3}>1. Articles: A / AN / THE</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><strong>a</strong> — before consonant sounds</li>
                  <li><strong>an</strong> — before vowel sounds</li>
                  <li><strong>the</strong> — both speaker & listener know what's meant</li>
                </ul>
                <p style={{ marginTop: "6px" }}>
                  <em>I saw <strong>a</strong> cat. <strong>The</strong> cat was black.</em>
                </p>
                <div style={trick}>
                  💡 First time you mention something → <strong>a/an</strong>.<br />
                  Second time onwards → <strong>the</strong>.<br />
                  <em>DE: Erstes Mal erwähnt → a/an. Ab dem zweiten Mal → the.</em>
                </div>
              </div>
              <div>
                <p style={h3}>2. Present Simple vs. Present Continuous</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><strong>Present Simple</strong> — habits, facts, routines<br />
                    <em>She works every day.</em></li>
                  <li><strong>Present Continuous</strong> — happening right now<br />
                    <em>She is working right now.</em></li>
                </ul>
                <p style={{ marginTop: "6px", fontSize: "0.83rem", color: "#666" }}>
                  DE: Simple = Gewohnheiten | Continuous = gerade jetzt
                </p>
                <div style={trick}>
                  💡 Time words are your signal:<br />
                  <span style={tag("#4caf50")}>always never every day</span> → Simple<br />
                  <span style={tag("#2196f3")}>now at the moment currently</span> → Continuous
                </div>
              </div>
            </div>
  
            {/* 3 & 4 */}
            <div style={{ ...card, ...grid2 }}>
              <div>
                <p style={h3}>3. Past Simple — Regular & Irregular Verbs</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><strong>Regular</strong> → add <strong>-ed</strong> &nbsp;✅&nbsp; walk → walked</li>
                  <li><strong>Irregular</strong> → must be memorised &nbsp;⚠️&nbsp; go → went</li>
                </ul>
                <p style={{ fontSize: "0.83rem", color: "#666", marginTop: "4px" }}>
                  DE: Regelmäßige → -ed anhängen. Unregelmäßige → auswendig lernen.
                </p>
                <div style={trick}>
                  💡 Group irregular verbs by pattern — don't memorise randomly:<br />
                  <em>ring→rang→rung | sing→sang→sung | drink→drank→drunk</em>
                </div>
              </div>
              <div>
                <p style={h3}>4. Modal Verbs (can / must / should / have to)</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><strong>can</strong> — ability / possibility</li>
                  <li><strong>must / have to</strong> — obligation</li>
                  <li><strong>should</strong> — advice</li>
                </ul>
                <p style={{ marginTop: "6px" }}>
                  <em>You should study every day.<br />You must not skip grammar.</em>
                </p>
                <div style={trick}>
                  💡 Modal verbs are <strong>never</strong> followed by "to" — except <strong>have to</strong>.<br />
                  ✅ I can go. &nbsp; ❌ I can to go.
                </div>
              </div>
            </div>
  
            {/* 5 & 6 */}
            <div style={{ ...card, ...grid2 }}>
              <div>
                <p style={h3}>5. Comparative & Superlative Adjectives</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li><strong>Short (1 syllable)</strong> → add <strong>-er / -est</strong><br />
                    fast → faster → fastest</li>
                  <li><strong>Long (2+ syllables)</strong> → use <strong>more / most</strong><br />
                    interesting → more interesting → most interesting</li>
                </ul>
                <p style={{ fontSize: "0.83rem", color: "#666", marginTop: "4px" }}>
                  DE: Kurze Adj. → -er/-est | Lange Adj. → more/most
                </p>
                <div style={trick}>
                  💡 "Big, fat cat" rule — one syllable = -er/-est. Two or more? Use more/most.
                </div>
              </div>
              <div>
                <p style={h3}>6. Present Perfect (A2 → B1 bridge)</p>
                <p>Structure: <strong>have/has + past participle</strong></p>
                <p>Usage:</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Experiences in your life (no specific time)</li>
                  <li>Recent actions with a present result</li>
                </ul>
                <p style={{ marginTop: "6px" }}>
                  <em>I have visited Paris.<br />She has just finished her homework.</em>
                </p>
                <div style={trick}>
                  💡 Keywords → Present Perfect:<br />
                  <em>ever, never, already, yet, just, since, for</em>
                </div>
              </div>
            </div>
  
            {/* 7 — Conjunctions (full width) */}
            <div style={card}>
              <p style={h3}>7. Conjunctions & Connectors</p>
              <div style={grid2}>
                <div>
                  <p>EN: Connectors make your sentences flow naturally.</p>
                  <p style={{ fontSize: "0.83rem", color: "#666" }}>
                    DE: Konnektoren lassen deine Sätze natürlich fließen.
                  </p>
                  <div style={trick}>
                    💡 <strong>However</strong> and <strong>Therefore</strong> always come at the start of a new sentence with a comma.<br />
                    ✅ <em>I studied hard. However, I didn't pass.</em>
                  </div>
                </div>
                <div>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.83rem" }}>
                    <thead>
                      <tr style={{ background: "#f5f5f5" }}>
                        <th style={{ padding: "5px 10px", textAlign: "left", border: "1px solid #e0e0e0" }}>Function</th>
                        <th style={{ padding: "5px 10px", textAlign: "left", border: "1px solid #e0e0e0" }}>Words</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Addition", "and, also, furthermore"],
                        ["Contrast", "but, however, although"],
                        ["Cause", "because, since, as"],
                        ["Result", "so, therefore, as a result"],
                      ].map(([fn, words]) => (
                        <tr key={fn}>
                          <td style={{ padding: "4px 10px", border: "1px solid #e0e0e0", fontWeight: 600 }}>{fn}</td>
                          <td style={{ padding: "4px 10px", border: "1px solid #e0e0e0", color: "#555" }}>{words}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
  
            {/* ── WRITING SECTION ── */}
            <p style={sectionTitle}>✍️ Writing</p>
  
            {/* 8 & 9 */}
            <div style={{ ...card, ...grid2 }}>
              <div>
                <p style={h3}>8. Always Use a Topic Sentence</p>
                <p>Every paragraph needs <strong>ONE</strong> main idea. Write it in the first sentence.</p>
                <p style={{ marginTop: "6px" }}>
                  <em>Social media has many advantages. First of all, ...</em>
                </p>
                <p style={{ fontSize: "0.83rem", color: "#666", marginTop: "4px" }}>
                  DE: Jeder Absatz braucht EINE Hauptidee — schreibe sie in den ersten Satz.
                </p>
                <div style={trick}>
                  💡 Cover your paragraph and read only the first sentence. Can someone understand the main point? If yes → good topic sentence.
                </div>
              </div>
              <div>
                <p style={h3}>9. The PEEL Structure (for paragraphs)</p>
                {[
                  { letter: "P", color: "#e53935", label: "Point", desc: "State your main idea" },
                  { letter: "E", color: "#8e24aa", label: "Evidence", desc: "Give an example or fact" },
                  { letter: "E", color: "#1e88e5", label: "Explain", desc: "Explain why it matters" },
                  { letter: "L", color: "#43a047", label: "Link", desc: "Connect back to the question" },
                ].map(({ letter, color, label, desc }) => (
                  <div key={label} style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "3px" }}>
                    <span style={{ ...tag(color), minWidth: "18px", textAlign: "center" }}>{letter}</span>
                    <span><strong>{label}</strong> — {desc}</span>
                  </div>
                ))}
                <div style={trick}>
                  💡 This works for school essays, emails, and reports at B1 level.
                </div>
              </div>
            </div>
  
            {/* 10 & 11 */}
            <div style={{ ...card, ...grid2 }}>
              <div>
                <p style={h3}>10. Avoid Repeating the Same Word</p>
                <p>Repetition makes writing dull. Use synonyms or pronouns instead.</p>
                <p style={{ marginTop: "6px" }}>
                  ❌ <em>The book is good. The book has good characters. The book is very good.</em>
                </p>
                <p style={{ marginTop: "4px" }}>
                  ✅ <em>The book is excellent. It features compelling characters and is highly recommended.</em>
                </p>
                <p style={{ fontSize: "0.83rem", color: "#666", marginTop: "4px" }}>
                  DE: Wiederholung macht Texte langweilig. Nutze Synonyme oder Pronomen.
                </p>
                <div style={trick}>
                  💡 After writing, highlight every repeated word → replace at least half of them.
                </div>
              </div>
              <div>
                <p style={h3}>11. Punctuation Rules You Must Know</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Comma before <strong>but, so, and</strong> in compound sentences</li>
                  <li>Capital letter after a full stop — <strong>always</strong></li>
                  <li>No comma between subject and verb</li>
                </ul>
                <p style={{ marginTop: "8px" }}>
                  ✅ <em>She was tired, but she kept studying.</em><br />
                  ❌ <em>She, kept studying.</em>
                </p>
                <p style={{ fontSize: "0.83rem", color: "#666", marginTop: "4px" }}>
                  DE: Komma vor but, so, and in zusammengesetzten Sätzen. Großschreibung nach einem Punkt.
                </p>
              </div>
            </div>
  
            {/* Quick Review Checklist */}
            <div style={{
              ...card,
              background: "#f9fbe7",
              border: "1px solid #c5e1a5",
              marginBottom: 0,
            }}>
              <p style={{ ...h3, color: "#33691e" }}>✅ Quick Review Checklist (before submitting any written text)</p>
              <div style={grid2}>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Did I use the correct tense?<br /><span style={{ color: "#888", fontSize: "0.82rem" }}>Habe ich die richtige Zeit verwendet?</span></li>
                  <li>Do my paragraphs each have a topic sentence?<br /><span style={{ color: "#888", fontSize: "0.82rem" }}>Hat jeder Absatz einen Themensatz?</span></li>
                  <li>Did I use connectors?<br /><span style={{ color: "#888", fontSize: "0.82rem" }}>Habe ich Konnektoren verwendet?</span></li>
                </ul>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Did I avoid repeating words?<br /><span style={{ color: "#888", fontSize: "0.82rem" }}>Habe ich Wortwiederholungen vermieden?</span></li>
                  <li>Did I check punctuation & capitalisation?<br /><span style={{ color: "#888", fontSize: "0.82rem" }}>Habe ich Interpunktion und Großschreibung geprüft?</span></li>
                </ul>
              </div>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  