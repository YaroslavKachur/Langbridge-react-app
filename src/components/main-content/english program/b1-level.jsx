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
      
      export default function GrammarB1En() {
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
            <div style={{ background: "#FF1616", borderRadius: "20px", padding: "14px" }}>
              <div style={{ background: "#fff", borderRadius: "14px", padding: "24px 28px" }}>
      
                <h1 style={{ textAlign: "center", fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px" }}>Grammar B1</h1>
      
                {/* 1. Present Perfect vs Past Simple */}
                <div style={card}>
                  <p style={h3}>1. Present Perfect (vs Past Simple)</p>
                  <div style={grid2}>
                    <div>
                      <p style={{ fontWeight: 700 }}>Present Perfect</p>
                      <p>Structure: have/has + past participle (V3)</p>
                      <p>Usage: Result, experience, or no specific time given</p>
                      <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                      <ul style={{ paddingLeft: "18px" }}>
                        <li>I have finished my homework.</li>
                        <li>She has never been to Berlin.</li>
                        <li>Have you ever eaten sushi?</li>
                        <li>They haven't arrived yet.</li>
                      </ul>
                    </div>
                    <div>
                      <p style={{ fontWeight: 700 }}>Past Simple</p>
                      <p>Structure: Subject + verb(-ed) / irregular form</p>
                      <p>Usage: Finished action at a specific time in the past</p>
                      <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                      <ul style={{ paddingLeft: "18px" }}>
                        <li>I finished it yesterday.</li>
                        <li>She visited Berlin in 2020.</li>
                        <li>We went to Italy last year.</li>
                        <li>Did you see that film?</li>
                      </ul>
                    </div>
                  </div>
                </div>
      
                {/* 2 & 3 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>2. Present Perfect Continuous</p>
                    <p>Structure: have/has been + verb(-ing)</p>
                    <p>Usage: Action started in the past and still continuing; focus on duration</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I have been studying for two hours.</li>
                      <li>She has been working all day.</li>
                      <li>How long have you been waiting?</li>
                      <li>It has been raining since morning.</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>3. Past Continuous</p>
                    <p>Structure: Subject + was/were + verb(-ing)</p>
                    <p>Usage: Action in progress at a specific time; often interrupted by another action</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I was reading when he called.</li>
                      <li>They were watching TV at 8 pm.</li>
                      <li>She was cooking when the alarm rang.</li>
                      <li>What were you doing yesterday?</li>
                    </ul>
                  </div>
                </div>
      
                {/* 4 & 5 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>4. Used to / Would</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>used to</strong> — past habits or states no longer true</li>
                      <li><strong>would</strong> — repeated past actions only (not states)</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I used to play football.</li>
                      <li>She used to live in Paris.</li>
                      <li>He would visit us every Sunday.</li>
                      <li>We would go to the beach every summer.</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>5. Future Forms</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>will</strong> — spontaneous decisions, predictions</li>
                      <li><strong>going to</strong> — plans and intentions</li>
                      <li><strong>Present Continuous</strong> — fixed arrangements</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I will call you later.</li>
                      <li>I am going to study tonight.</li>
                      <li>She is going to travel next week.</li>
                      <li>I am meeting him tomorrow at 6.</li>
                    </ul>
                  </div>
                </div>
      
                {/* 6 & 7 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>6. First Conditional</p>
                    <p>Structure: If + present simple → will + base verb</p>
                    <p>Usage: Real and possible situations in the future</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>If it rains, I will stay home.</li>
                      <li>If you study, you will pass.</li>
                      <li>If she calls, I'll answer.</li>
                      <li>What will you do if you fail?</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>7. Second Conditional</p>
                    <p>Structure: If + past simple → would + base verb</p>
                    <p>Usage: Unreal or hypothetical situations in the present/future</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>If I had money, I would travel.</li>
                      <li>If I were you, I would do it.</li>
                      <li>She would buy a house if she won.</li>
                      <li>What would you do if you lost your job?</li>
                    </ul>
                  </div>
                </div>
      
                {/* 8 & 9 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>8. Passive Voice</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>Present:</strong> am/is/are + past participle</li>
                      <li><strong>Past:</strong> was/were + past participle</li>
                    </ul>
                    <p>Usage: Action is more important than who does it</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>The book is written by him.</li>
                      <li>The car was repaired yesterday.</li>
                      <li>English is spoken worldwide.</li>
                      <li>The window was broken in the storm.</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>9. Relative Clauses</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>who</strong> — for people</li>
                      <li><strong>which</strong> — for things</li>
                      <li><strong>that</strong> — for people or things (informal)</li>
                    </ul>
                    <p>Usage: Add extra information about a noun</p>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>The man who lives here is a teacher.</li>
                      <li>The book which I bought is interesting.</li>
                      <li>My sister, who lives in Berlin, visits us.</li>
                      <li>The café that we went to has closed.</li>
                    </ul>
                  </div>
                </div>
      
                {/* 10 & 11 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>10. Modal Verbs (Advanced)</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>might / may / could</strong> — possibility</li>
                      <li><strong>must / can't</strong> — logical deduction</li>
                      <li><strong>should / ought to</strong> — advice</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>He might come later.</li>
                      <li>She must be tired after the trip.</li>
                      <li>That can't be right.</li>
                      <li>You should see a doctor.</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>11. Gerund vs Infinitive</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>Gerund (-ing):</strong> enjoy, mind, avoid, finish</li>
                      <li><strong>Infinitive (to):</strong> want, decide, hope, plan</li>
                      <li><strong>Both — meaning changes:</strong> stop, remember, try</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I enjoy reading.</li>
                      <li>I want to learn.</li>
                      <li>I stopped to talk to her. (paused)</li>
                      <li>I stopped talking to her. (no longer)</li>
                    </ul>
                  </div>
                </div>
      
                {/* 12, 13, 14, 15 */}
                <div style={{ ...card, ...grid2 }}>
                  <div>
                    <p style={h3}>12. Reported Speech</p>
                    <p>Usage: Report what someone said — tense shifts back one step</p>
                    <ul style={{ paddingLeft: "18px", marginTop: "4px" }}>
                      <li>Present Simple → Past Simple</li>
                      <li>will → would | can → could</li>
                      <li>today → that day</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>"I am tired." → He said he was tired.</li>
                      <li>"I will call." → She said she would call.</li>
                      <li>"I can swim." → He said he could swim.</li>
                      <li>"I saw her." → She said she had seen her.</li>
                    </ul>
      
                    <p style={{ ...h3, marginTop: "12px" }}>13. Comparatives & Superlatives</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>as + adjective + as (equality)</li>
                      <li>not as + adjective + as (less than)</li>
                      <li>far / much + comparative (stronger)</li>
                      <li>The more … the more … (double)</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>She is as tall as her brother.</li>
                      <li>This wasn't as hard as I expected.</li>
                      <li>This laptop is far more expensive.</li>
                      <li>The more you read, the better you get.</li>
                    </ul>
                  </div>
                  <div>
                    <p style={h3}>14. Quantifiers</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>many / a few / several</strong> — countable</li>
                      <li><strong>much / a little</strong> — uncountable</li>
                      <li><strong>a lot of / plenty of</strong> — both</li>
                      <li><strong>few / little</strong> = not enough (negative sense)</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>I have a few friends here.</li>
                      <li>There is little time left!</li>
                      <li>She doesn't have much experience.</li>
                      <li>There are plenty of options.</li>
                    </ul>
      
                    <p style={{ ...h3, marginTop: "12px" }}>15. Linking Words</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li><strong>although / even though</strong> — concession (+ clause)</li>
                      <li><strong>despite / in spite of</strong> — concession (+ noun/-ing)</li>
                      <li><strong>therefore / as a result</strong> — result</li>
                      <li><strong>moreover / furthermore</strong> — addition</li>
                    </ul>
                    <p style={{ fontWeight: 600, marginTop: "4px" }}>Examples:</p>
                    <ul style={{ paddingLeft: "18px" }}>
                      <li>Although it was raining, we went out.</li>
                      <li>Despite being tired, she finished.</li>
                      <li>I was exhausted; therefore, I slept early.</li>
                      <li>He studied hard. As a result, he passed.</li>
                    </ul>
                  </div>
                </div>
      
              </div>
            </div>
          </section>
        );
      }
      