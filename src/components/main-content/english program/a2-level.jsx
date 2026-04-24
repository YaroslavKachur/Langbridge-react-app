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

export default function GrammarA2() {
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

          <h1 style={{ textAlign: "center", fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px" }}>Grammar A2</h1>

          {/* 1. Past Tenses */}
          <div style={card}>
            <p style={h3}>1. Past Tenses</p>
            <div style={grid2}>
              <div>
                <p style={{ fontWeight: 700 }}>Past Simple</p>
                <p>Structure: Subject + verb (V2 / -ed)</p>
                <p>Usage: Finished actions in the past</p>
                <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I worked yesterday.</li>
                  <li>She visited her friend.</li>
                  <li>They watched a movie.</li>
                  <li>We played football.</li>
                </ul>
              </div>
              <div>
                <p style={{ fontWeight: 700 }}>Past Continuous</p>
                <p>Structure: Subject + was/were + verb(-ing)</p>
                <p>Usage: Action in progress at a specific time in the past</p>
                <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>I was working at 6 pm.</li>
                  <li>She was reading a book.</li>
                  <li>They were playing outside.</li>
                  <li>We were watching TV.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 2 & 3 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>2. Modal Verbs</p>
              <p>Structure: Subject + modal + base verb</p>
              <p>Usage: Obligation, advice, possibility, ability</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>You must study more.</li>
                <li>I have to go now.</li>
                <li>You should sleep early.</li>
                <li>She might come later.</li>
              </ul>
            </div>
            <div>
              <p style={h3}>3. Comparatives & Superlatives</p>
              <p>Structure:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>Comparative: adjective + -er / more + adjective</li>
                <li>Superlative: the + adjective + -est / most</li>
              </ul>
              <p>Usage: Compare things or show extremes</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>This book is better.</li>
                <li>She is taller than me.</li>
                <li>This task is more difficult.</li>
                <li>He is the best player.</li>
              </ul>
            </div>
          </div>

          {/* 4 & 5 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>4. Future Forms</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li><strong>will</strong> — Subject + will + verb</li>
                <li><strong>going to</strong> — Subject + am/is/are + going to + verb</li>
              </ul>
              <p>Usage:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>will — decisions, predictions</li>
                <li>going to — plans, intentions</li>
              </ul>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I will call you later.</li>
                <li>She will travel tomorrow.</li>
                <li>I am going to study tonight.</li>
                <li>They are going to move soon.</li>
              </ul>
            </div>
            <div>
              <p style={h3}>5. Reflexive Verbs</p>
              <p>Structure: Subject + verb + reflexive pronoun</p>
              <p>Usage: Subject = object</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I hurt myself.</li>
                <li>She introduced herself.</li>
                <li>He taught himself.</li>
                <li>We enjoyed ourselves.</li>
              </ul>
            </div>
          </div>

          {/* 6 & 7 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>6. Prepositions</p>
              <p>Structure: Preposition + noun</p>
              <p>Usage: Time, place, position</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I am at home.</li>
                <li>She is in the room.</li>
                <li>We meet on Monday.</li>
                <li>The cat is on the table.</li>
              </ul>
            </div>
            <div>
              <p style={h3}>7. Sentence Structure</p>
              <p>Structure: Subject + adverb + verb + object</p>
              <p>Usage: Organize sentences correctly</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I always go to school.</li>
                <li>She often drinks coffee.</li>
                <li>They never eat meat.</li>
                <li>We usually start early.</li>
              </ul>
            </div>
          </div>

          {/* 8 & 9 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>8. Questions</p>
              <p>Structure: Question word + auxiliary + subject + verb</p>
              <p>Usage: Ask for information</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>Why are you late?</li>
                <li>When do you start?</li>
                <li>How long do you work?</li>
                <li>Where do they live?</li>
              </ul>
            </div>
            <div>
              <p style={h3}>9. Conjunctions</p>
              <p>Structure: Sentence + conjunction + sentence</p>
              <p>Usage: Connect ideas</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I stay home because I am tired.</li>
                <li>She is happy because she passed.</li>
                <li>We go out and eat dinner.</li>
                <li>He is tired but works.</li>
              </ul>
            </div>
          </div>

          {/* 10, 11, 12 */}
          <div style={{ ...card, ...grid2 }}>
            <div>
              <p style={h3}>10. Adverbs</p>
              <p>Structure: Subject + verb + adverb</p>
              <p>Usage: Describe how or how often</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I often read books.</li>
                <li>She quickly finished her work.</li>
                <li>He always wakes up early.</li>
                <li>They rarely travel.</li>
              </ul>
            </div>
            <div>
              <p style={h3}>11. Countable / Uncountable</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>many + countable</li>
                <li>much + uncountable</li>
              </ul>
              <p>Usage: Talk about quantity</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>I have many books.</li>
                <li>There is much water.</li>
                <li>We have a lot of time.</li>
                <li>She bought many apples.</li>
              </ul>

              <p style={h3}>12. Passive (Basic)</p>
              <p>Structure: Subject + am/is/are + V3</p>
              <p>Usage: Focus on action, not the doer</p>
              <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
              <ul style={{ paddingLeft: "18px" }}>
                <li>The book is written.</li>
                <li>The house is built.</li>
                <li>The food is prepared.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
