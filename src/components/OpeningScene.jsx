import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import bangun from "../assets/bangun-ruang.png";

export default function OpeningScene({ onFinish }) {
  const audioRef = useRef();
  const [started, setStarted] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleStart = () => {
    audioRef.current?.play();
    setStarted(true);

    setTimeout(() => {
      setShowText(true);
      const utter = new SpeechSynthesisUtterance("Mari memahami bangun ruang");
      speechSynthesis.speak(utter);
      setTimeout(onFinish, 5000);
    }, 3000);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-green-700 via-green-800 to-green-900 flex justify-center items-center relative overflow-hidden text-white">
      <audio ref={audioRef} src="/backsound.mp3" loop />

      {!started ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center text-center space-y-6 z-20"
        >
          <img
            src={bangun}
            alt="Bangun Ruang"
            className="w-60 md:w-80 drop-shadow-lg animate-pulse"
          />
          <motion.h1
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-2xl md:text-3xl font-semibold"
          >
            Selamat Datang di Media Pembelajaran Matematika
          </motion.h1>
          <button
            onClick={handleStart}
            className="bg-white text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-blue-100 transition duration-300 text-lg"
          >
            Mulai Pembelajaran
          </button>
        </motion.div>
      ) : (
        <>
          <motion.div
            className="absolute left-0 top-0 w-1/2 h-full bg-blue-800 z-10"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: 3 }}
          />
          <motion.div
            className="absolute right-0 top-0 w-1/2 h-full bg-blue-800 z-10"
            initial={{ x: 0 }}
            animate={{ x: "100%" }}
            transition={{ duration: 3 }}
          />
          {showText && (
            <motion.h1
              className="text-white text-4xl font-bold z-20 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Mari Memahami Bangun Ruang
            </motion.h1>
          )}
        </>
      )}
    </div>
  );
}
