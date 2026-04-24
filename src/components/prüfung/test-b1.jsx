import { useState } from "react";


const questions = [
  { id: 1, type: "choice", text: "If I ___ more time, I would travel more.", options: ["A) have", "B) had", "C) will have", "D) having"], correct: 1 },
  { id: 2, type: "choice", text: "She ___ to Paris next week.", options: ["A) goes", "B) go", "C) is going", "D) went"], correct: 2 },
  { id: 3, type: "choice", text: "I ___ working here for 5 years.", options: ["A) am", "B) have been", "C) was", "D) will"], correct: 1 },
  { id: 4, type: "choice", text: "He said that he ___ tired.", options: ["A) is", "B) was", "C) be", "D) been"], correct: 1 },
  { id: 5, type: "choice", text: "This house ___ in 1990.", options: ["A) built", "B) was built", "C) is build", "D) builds"], correct: 1 },
  { id: 6, type: "choice", text: "You ___ smoke here.", options: ["A) must", "B) don’t have to", "C) mustn’t", "D) should"], correct: 2 },
  { id: 7, type: "choice", text: "I’m interested ___ learning English.", options: ["A) on", "B) in", "C) at", "D) for"], correct: 1 },
  { id: 8, type: "choice", text: "She speaks English very ___.", options: ["A) good", "B) well", "C) better", "D) best"], correct: 1 },

  { id: 9, type: "input", text: "If I ___ (be) you, I would study more.", correct: ["were"] },
  { id: 10, type: "input", text: "They ___ (live) here for 10 years.", correct: ["have lived"] },
  { id: 11, type: "input", text: "The book ___ (write) by a famous author.", correct: ["was written"] },
  { id: 12, type: "input", text: "He ___ (not / finish) his work yet.", correct: ["has not finished", "hasn't finished"] },

  { id: 13, type: "input", text: "(if / I / have / money / I / buy / car)", correct: ["If I had money, I would buy a car"] },
  { id: 14, type: "input", text: "(she / say / she / be / tired)", correct: ["She said she was tired"] }
];

function TestB1() {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState({});
  const [inputAnswers, setInputAnswers] = useState({});

  function handleAnswer(qi, oi) {
    if (answered[qi] !== undefined) return;

    setAnswered(prev => ({ ...prev, [qi]: oi }));

    if (oi === questions[qi].correct) {
      setScore(prev => prev + 1);
    }
  }

  function handleInputChange(qi, value) {
    setInputAnswers(prev => ({
      ...prev,
      [qi]: value
    }));
  }

  function checkInputAnswer(qi) {
    if (answered[qi] !== undefined) return;

    const user = inputAnswers[qi]?.toLowerCase().trim();
    const correctAnswers = questions[qi].correct;

    const isCorrect = correctAnswers.some(
      ans => ans.toLowerCase() === user
    );

    setAnswered(prev => ({ ...prev, [qi]: isCorrect }));

    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  }

  function resetQuiz() {
    setScore(0);
    setAnswered({});
    setInputAnswers({});
  }

  return (
    <section
      style={{
        backgroundColor: "#F9F9F9",
        height: "640px",
        width: "1072px",
        borderRadius: "25px",
        border: "solid 1px rgba(0, 0, 0, 0.3)",
        overflowY: "auto",
        padding: "10px"
      }}
    >
      <h1>B1 Test 🇬🇧</h1>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Points: {score} / {questions.length}</h2>
        <button onClick={resetQuiz}>Restart</button>
      </div>

      <h3 style={{ marginBottom: "25px" }}>
        If you have less than a 60%, then you didnʼt pass
      </h3>

      {questions.map((q, qi) => (
        <div key={q.id} style={{ marginBottom: "16px" }}>
          <p>{q.id}. {q.text}</p>

          {q.type === "choice" && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {q.options.map((opt, oi) => {
                const isAnswered = answered[qi] !== undefined;
                const isChosen = answered[qi] === oi;
                const isCorrect = oi === q.correct;

                let bgColor = "#fff";
                if (isAnswered && isCorrect) bgColor = "#d4edda";
                if (isAnswered && isChosen && !isCorrect) bgColor = "#f8d7da";

                return (
                  <button
                    key={oi}
                    onClick={() => handleAnswer(qi, oi)}
                    disabled={isAnswered}
                    style={{
                      backgroundColor: bgColor,
                      padding: "8px 12px"
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === "input" && (
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <input
                type="text"
                value={inputAnswers[qi] || ""}
                onChange={(e) => handleInputChange(qi, e.target.value)}
                disabled={answered[qi] !== undefined}
              />
              <button
                onClick={() => checkInputAnswer(qi)}
                disabled={answered[qi] !== undefined}
              >
                Check
              </button>

              {answered[qi] !== undefined && (
                <span style={{ color: answered[qi] ? "green" : "red" }}>
                  {answered[qi] ? "Correct" : "Wrong"}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export default TestB1;