import { motion } from "framer-motion";
import { useEffect } from "react";
import karakter from "../assets/karakter2.png";

export default function IntroText({ onNext }) {
  useEffect(() => {
    const speak = () => {
      const voices = speechSynthesis.getVoices();
      const utter = new SpeechSynthesisUtterance(
        "Hallo adik-adik, jadi kali ini kita akan belajar memahami bangun ruang"
      );

      const femaleVoice = voices.find(
        (v) =>
          (v.name.toLowerCase().includes("female") ||
            v.name.toLowerCase().includes("woman") ||
            v.name.toLowerCase().includes("ida") ||
            v.name.toLowerCase().includes("gadis") ||
            v.lang === "id-ID" ||
            v.name.toLowerCase().includes("indonesia")) &&
          !v.name.toLowerCase().includes("google")
      );

      if (femaleVoice) utter.voice = femaleVoice;

      utter.pitch = 1.2;
      utter.rate = 0.95;
      speechSynthesis.speak(utter);
    };

    if (speechSynthesis.getVoices().length === 0) {
      speechSynthesis.onvoiceschanged = speak;
    } else {
      speak();
    }

    return () => {
      speechSynthesis.cancel();
    };
  }, []);

  return (
    <motion.div
      className="w-full h-screen bg-green-800 flex flex-col justify-center items-center text-white p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="flex items-center max-w-3xl bg-green-700 p-6 rounded-xl shadow-lg"
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <motion.img
          src={karakter}
          alt="Karakter Guru"
          className="w-24 md:w-28 mr-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        />
        <motion.p
          className="text-2xl md:text-3xl font-semibold leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          Hallo adik², jadi kali ini kita akan belajar memahami bangun ruang
        </motion.p>
      </motion.div>

      <motion.button
        onClick={onNext}
        className="mt-10 bg-white text-green-800 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-green-100 transition duration-300 text-lg"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        Lanjutkan
      </motion.button>
    </motion.div>
  );
}
