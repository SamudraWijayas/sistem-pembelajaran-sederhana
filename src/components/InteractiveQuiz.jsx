import { useEffect, useState } from "react";

export default function InteractiveQuiz() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/questions")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  useEffect(() => {
    if (questions.length > 0 && !finished) {
      const utter = new SpeechSynthesisUtterance(questions[index].question);
      speechSynthesis.speak(utter);
    }
  }, [index, questions]);

  const handleAnswer = (option) => {
    const correct = option === questions[index].correct_answer;
    setSelected(option);
    if (correct) setScore(score + 1);
    fetch("http://localhost:5000/api/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: 1,
        question_id: questions[index].id,
        selected_option: option,
        is_correct: correct,
      })
    });
    setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex(index + 1);
        setSelected("");
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  if (finished) return <p className="text-center p-6">Selesai! Lihat hasil di menu "Hasil"</p>;

  if (questions.length === 0) return <p className="text-center p-6">Memuat soal...</p>;

  const q = questions[index];
  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">Soal {index + 1}</h2>
      <p className="mb-4">{q.question}</p>
      <div className="grid grid-cols-1 gap-3">
        {[q.option_a, q.option_b, q.option_c, q.option_d].map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            disabled={selected !== ""}
            className={`py-2 px-4 rounded text-white ${
              selected === ""
                ? "bg-blue-600 hover:bg-blue-800"
                : opt === q.correct_answer
                ? "bg-green-500"
                : opt === selected
                ? "bg-red-500"
                : "bg-gray-300 text-black"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}