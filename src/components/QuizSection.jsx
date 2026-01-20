import { useEffect, useState } from "react";
import questions from "./questions";
import { motion, AnimatePresence } from "framer-motion";
import karakter from "../assets/karakter2.png";

export default function InteractiveQuiz() {
  const [current, setCurrent] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});

  const q = questions[current];

  useEffect(() => {
    const utter = new SpeechSynthesisUtterance(
      "Halo! Yuk kerjakan soal tentang bangun ruang berikut. Baca baik-baik ya!"
    );
    speechSynthesis.speak(utter);
    return () => speechSynthesis.cancel();
  }, []);

  const handleSubmit = () => {
    const normalizedUserAnswer = userAnswer
      .trim()
      .replace(/\s+/g, "")
      .toLowerCase();
    const normalizedCorrectAnswer = q.correctAnswer
      .trim()
      .replace(/\s+/g, "")
      .toLowerCase();

    setUserAnswers((prev) => ({
      ...prev,
      [current]: userAnswer.trim(),
    }));

    if (normalizedUserAnswer === normalizedCorrectAnswer) {
      setScore((prev) => prev + 1);
    } else {
      setIncorrectQuestions((prev) => [...prev, current + 1]);
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setUserAnswer("");
    setShowExplanation(false);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center bg-gradient-to-br from-white via-green-50 to-white rounded-3xl shadow-xl relative">
        <h2 className="text-4xl font-bold text-emerald-600 mb-4">
          🎉 Kuis Selesai!
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Skor kamu:{" "}
          <span className="font-extrabold text-emerald-700 text-2xl">
            {score}
          </span>{" "}
          dari {questions.length} soal.
        </p>

        <div className="bg-white border border-blue-200 p-6 rounded-2xl shadow-md text-left">
          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            📘 Evaluasi Jawaban
          </h3>
          <ul className="space-y-2">
            {questions.map((question, index) => {
              const questionNumber = index + 1;
              const isIncorrect = incorrectQuestions.includes(questionNumber);
              const userAnswerText = userAnswers[index] || "";
              return (
                <li
                  key={question.id}
                  className={`rounded-xl px-4 py-3 border ${
                    isIncorrect
                      ? "bg-red-50 border-red-300 text-red-700"
                      : "bg-green-50 border-green-300 text-green-700"
                  }`}
                >
                  <span className="font-medium">Soal {questionNumber}:</span>{" "}
                  {isIncorrect ? "❌ Salah" : "✅ Benar"} — {question.question}
                  <br />
                  <span className="italic">Jawaban kamu: {userAnswerText}</span>
                  <br />
                  <span className="italic">
                    Jawaban benar: {question.correctAnswer}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-6 text-gray-600 font-medium">
          Tetap semangat belajar ya! 💪
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto relative">

      {/* Progress Bar */}
      <div className="mb-2 text-sm text-gray-600 text-right">
        Soal {current + 1} dari {questions.length}
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
        <div
          className="h-2 rounded-full bg-blue-500 transition-all duration-500"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Karakter */}
      <div className="flex items-start gap-4 mb-6">
        <img
          src={karakter}
          alt="Karakter"
          className="w-24 md:w-28 animate-wiggle"
        />
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-xl shadow-sm">
          <p className="text-gray-800 font-medium leading-relaxed">
            Halo! Yuk kerjakan soal tentang <strong>bangun ruang</strong>{" "}
            berikut ini. Baca baik-baik ya!
          </p>
        </div>
      </div>

      {/* Soal */}
      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.4 }}
          className="bg-white p-6 rounded-2xl shadow-xl space-y-4 relative"
        >
          <h2 className="text-2xl font-bold text-blue-700">{q.question}</h2>

          {q.image && (
            <motion.img
              src={q.image}
              alt="Gambar soal"
              className="h-48 mx-auto object-contain rounded-lg"
              initial={{ y: 0 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}

          {!showExplanation ? (
            <>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Tuliskan jawaban atau penyelesaianmu di sini..."
                className="w-full h-36 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 resize-none transition"
              />
              <button
                onClick={handleSubmit}
                disabled={userAnswer.trim() === ""}
                className="mt-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                Kirim Jawaban
              </button>
            </>
          ) : (
            <>
              <div className="bg-green-50 border border-green-300 p-4 rounded-xl text-green-800">
                <p>
                  <strong>Penjelasan:</strong> {q.explanation}
                </p>
              </div>
              <button
                onClick={handleNext}
                className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                Soal Berikutnya
              </button>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
