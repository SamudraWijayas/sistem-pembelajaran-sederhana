import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OpeningScene from "./components/OpeningScene";
import VideoPlayer from "./components/VideoPlayer";
import MateriContent from "./components/MateriContent";
import QuizSection from "./components/QuizSection";
import IntroText from "./components/IntroText";
import Nav from "./components/Nav";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [showIntro, setShowIntro] = useState(false);

  const handleOpeningFinish = () => {
    setShowOpening(false);
    setShowIntro(true);
  };

  const handleIntroNext = () => {
    setShowIntro(false);
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        {showOpening ? (
          <OpeningScene key="opening" onFinish={handleOpeningFinish} />
        ) : showIntro ? (
          <IntroText key="intro" onNext={handleIntroNext} />
        ) : (
          <motion.div
            key="main"
            className="min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <Nav />
            <Routes>
              <Route path="/" element={<MateriContent />} />
              <Route path="/video" element={<VideoPlayer />} />
              <Route path="/quiz" element={<QuizSection />} />
            </Routes>
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
