import { useState } from "react";

const questions = [
  { id: 1, type: "choice", text: "She __ my sister.", options: ["A) am", "B) is", "C) are", "D) be"], correct: 1 },
  { id: 2, type: "choice", text: "They __ from Spain.", options: ["A) is", "B) am", "C) are", "D) be"], correct: 2 },
  { id: 3, type: "choice", text: "I __ a student.", options: ["A) is", "B) are", "C) am", "D) be"], correct: 2 },
  { id: 4, type: "choice", text: "__ you like coffee?", options: ["A) Do", "B) Does", "C) Are", "D) Is"], correct: 0 },
  { id: 5, type: "choice", text: "He __ football every day.", options: ["A) play", "B) plays", "C) playing", "D) played"], correct: 1 },
  { id: 6, type: "choice", text: "We __ TV now.", options: ["A) watch", "B) watches", "C) are watching", "D) watching"], correct: 2 },
  { id: 7, type: "choice", text: "There __ a book on the table.", options: ["A) are", "B) is", "C) be", "D) am"], correct: 1 },
  { id: 8, type: "choice", text: "I have __ apple.", options: ["A) a", "B) an", "C) the", "D) —"], correct: 1 },

  { id: 9, type: "input", text: "She ___ (go) to school every day.", correct: ["goes"] },
  { id: 10, type: "input", text: "I ___ (not / like) milk.", correct: ["do not like", "don't like"] },
  { id: 11, type: "input", text: "They ___ (be) happy.", correct: ["are"] },
  { id: 12, type: "input", text: "He ___ (have) a car.", correct: ["has"] },
  { id: 13, type: "input", text: "We ___ (study) English now.", correct: ["are studying"] }
];

function TestA1() {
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
    <h1>A1 Test 🇬🇧</h1>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2>Points: {score} / {questions.length}</h2>
      <button onClick={resetQuiz}>Restart</button>
    </div>

    <h3 style={{ marginBottom: "25px" }}>
      If you have less than a half, then you didnʼt pass
    </h3>

    {questions.map((q, qi) => (
      <div key={q.id} style={{ marginBottom: "16px" }}>
        <p>{q.id}. {q.text}</p>

        {/* multiple choice */}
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
                    padding: "8px 12px",
                    cursor: isAnswered ? "default" : "pointer"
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

export default TestA1;