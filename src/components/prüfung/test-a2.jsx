import { useState } from "react";


const questions = [
 
  { id: 1, type: "choice", text: "I ___ to the cinema yesterday.", options: ["A) go", "B) went", "C) gone", "D) going"], correct: 1 },
  { id: 2, type: "choice", text: "She ___ already finished her homework.", options: ["A) have", "B) has", "C) had", "D) having"], correct: 1 },
  { id: 3, type: "choice", text: "We ___ dinner when he arrived.", options: ["A) have", "B) had", "C) were having", "D) are having"], correct: 2 },
  { id: 4, type: "choice", text: "If it rains, we ___ at home.", options: ["A) stay", "B) stayed", "C) will stay", "D) staying"], correct: 2 },
  { id: 5, type: "choice", text: "There ___ many people in the park yesterday.", options: ["A) is", "B) are", "C) was", "D) were"], correct: 3 },
  { id: 6, type: "choice", text: "I ___ never been to London.", options: ["A) have", "B) has", "C) had", "D) am"], correct: 0 },
  { id: 7, type: "choice", text: "She is ___ than her brother.", options: ["A) tall", "B) taller", "C) tallest", "D) more tall"], correct: 1 },
  { id: 8, type: "choice", text: "This is ___ book I have ever read.", options: ["A) good", "B) better", "C) the best", "D) best"], correct: 2 },

  
  { id: 9, type: "input", text: "He ___ (visit) his friend last week.", correct: ["visited"] },
  { id: 10, type: "input", text: "I ___ (not / see) that movie yet.", correct: ["have not seen", "haven't seen"] },
  { id: 11, type: "input", text: "They ___ (play) football when it started to rain.", correct: ["were playing"] },
  { id: 12, type: "input", text: "She ___ (work) here since 2020.", correct: ["has worked"] },

 
  { id: 13, type: "input", text: "(I / just / finish / my homework)", correct: ["I have just finished my homework"] },
  { id: 14, type: "input", text: "(she / go / to school / yesterday)", correct: ["She went to school yesterday"] }
];

function TestA2() {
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
      <h1>A2 Test 🇬🇧</h1>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems:"center" }}>
        <h2>Points: {score} / {questions.length}</h2>
        <button onClick={resetQuiz}>Restart</button>
      </div>

      <h3 style={{ marginBottom: "25px" }}>
        If you have less than a half, then you didnʼt pass
      </h3>

      {questions.map((q, qi) => (
        <div key={q.id} style={{ marginBottom: "16px" }}>
          <p>{q.id}. {q.text}</p>

          {/* CHOICE */}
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

          {/* input */}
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

export default TestA2;