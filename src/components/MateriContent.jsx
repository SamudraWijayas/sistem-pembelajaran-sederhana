import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import materiBangunRuang from "./bangunRuang";
import karakter from "../assets/karakter2.png";

const MateriContent = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(-2); // -2: opening, -1: intro
  const [isPaused, setIsPaused] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const formulas = {
    Kubus: "Volume = s³, Luas Permukaan = 6 × s²",
    Balok: "Volume = p × l × t, Luas Permukaan = 2 × (p × l + p × t + l × t)",
    Prisma:
      "Volume = Luas Alas × Tinggi, Luas Permukaan = Keliling Alas × Tinggi + 2 × Luas Alas",
    Limas: "Volume = 1/3 × Luas Alas × Tinggi",
    Tabung: "Volume = π × r² × t, Luas Permukaan = 2 × π × r × (r + t)",
    Kerucut: "Volume = 1/3 × π × r² × t, Luas Permukaan = π × r × (r + s)",
    Bola: "Volume = 4/3 × π × r³, Luas Permukaan = 4 × π × r²",
  };

  const speakText = (text, callback) => {
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "id-ID";
    utter.pitch = 1.1;
    utter.rate = 0.95;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => {
      setIsSpeaking(false);
      if (!isPaused) callback();
    };
    speechSynthesis.speak(utter);
  };

  useEffect(() => {
    if (isPaused) {
      speechSynthesis.cancel();
      return;
    }

    if (currentIndex === -2) {
      // Opening
      setTimeout(() => setCurrentIndex(-1), 3000);
    } else if (currentIndex === -1) {
      speakText(
        "Selamat datang di pembelajaran bangun ruang. Yuk kita mulai!",
        () => setTimeout(() => setCurrentIndex(0), 1000)
      );
    } else if (currentIndex < materiBangunRuang.length) {
      const item = materiBangunRuang[currentIndex];
      speakText(
        `Ini adalah ${item.nama}. ${item.deskripsi}. Rumusnya adalah: ${
          formulas[item.nama] || ""
        }`,
        () => setTimeout(() => setCurrentIndex((prev) => prev + 1), 2000)
      );
    }
  }, [currentIndex, isPaused]);

  const handlePauseToggle = () => {
    if (isPaused) {
      setIsPaused(false);
    } else {
      speechSynthesis.cancel();
      setIsPaused(true);
    }
  };

  const handleSkip = () => {
    speechSynthesis.cancel();
    setCurrentIndex(materiBangunRuang.length);
  };

  if (currentIndex >= materiBangunRuang.length) {
    return (
      <div className="p-6 text-center max-w-3xl mx-auto bg-green-50 rounded-xl shadow-md">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Selesai!</h2>
        <p className="text-gray-700 mb-6">
          Kamu telah menyelesaikan semua materi. Siap mencoba soal?
        </p>
        <button
          onClick={() => navigate("/quiz")}
          className="bg-green-700 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-green-800 transition duration-300 text-lg"
        >
          Mulai Contoh Soal
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto bg-green-50 rounded-xl shadow-md relative">
      {/* Kontrol Playback */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button
          onClick={handlePauseToggle}
          className="text-sm bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded"
        >
          {isPaused ? "Lanjut" : "Pause"}
        </button>
        <button
          onClick={handleSkip}
          className="text-sm bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Lewati
        </button>
      </div>

      {/* Intro Scene */}
      {currentIndex === -2 && (
        <motion.div
          className="text-center py-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            Media Pembelajaran Interaktif
          </h1>
          <p className="text-gray-700 text-lg">Bangun Ruang 3 Dimensi</p>
        </motion.div>
      )}

      {/* Karakter & Dialog */}
      {currentIndex >= -1 && currentIndex < materiBangunRuang.length && (
        <div className="flex items-start gap-4 mb-6">
          <motion.img
            src={karakter}
            alt="Karakter"
            className={`w-24 md:w-28 ${isSpeaking ? "animate-bounce" : ""}`}
            animate={{ scale: isSpeaking ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
          <div className="bg-yellow-100 border border-yellow-400 p-4 rounded-xl max-w-3xl shadow">
            <p className="text-gray-800 leading-relaxed">
              {currentIndex === -1
                ? "Selamat datang! Yuk kita pelajari bangun ruang!"
                : `Penjelasan tentang ${materiBangunRuang[currentIndex]?.nama}`}
            </p>
          </div>
        </div>
      )}

      {/* Materi Scene */}
      <AnimatePresence mode="wait">
        {currentIndex >= 0 && (
          <motion.div
            key={materiBangunRuang[currentIndex]?.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-6 rounded shadow space-y-3 mb-6"
          >
            <h3 className="text-xl font-semibold text-blue-600">
              {materiBangunRuang[currentIndex]?.id}.{" "}
              {materiBangunRuang[currentIndex]?.nama}
            </h3>
            <img
              src={materiBangunRuang[currentIndex]?.gambar}
              alt={materiBangunRuang[currentIndex]?.nama}
              className="w-40 h-40 object-contain mx-auto"
            />
            <p>{materiBangunRuang[currentIndex]?.deskripsi}</p>
            <p className="text-green-700 font-semibold text-center">
              {formulas[materiBangunRuang[currentIndex]?.nama]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MateriContent;
