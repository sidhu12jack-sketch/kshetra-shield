import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Problem from "./pages/Problem";
import Solution from "./pages/Solution";
import Team from "./pages/Team";

export default function App() {
  const speak = () => {
  const supportedLangs = ['ta-IN', 'te-IN', 'hi-IN', 'en-US'];

  const userLang = navigator.language || 'en-US';

  let lang = 'en-US';
  if (supportedLangs.includes(userLang)) {
    lang = userLang;
  } else {
    const found = supportedLangs.find((l) => l.startsWith(userLang.slice(0, 2)));
    if (found) {
      lang = found;
    }
  }

   const texts: Record<string, string> = {
    'ta-IN': 'வணக்கம், நான் க்ஷேத்ரா லோகோ',
    'te-IN': 'నమస్కారం, నేను క్షేత్ర లోగో',
    'hi-IN': 'नमस्ते, मैं क्षेत्र लोगो हूँ',
    'en-US': 'Hey I am Kshetra Logo',
  };

  const utter = new SpeechSynthesisUtterance(texts[lang]);
  utter.lang = lang;
  speechSynthesis.speak(utter);
};

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/solution" element={<Solution />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>

      <img
        src="/logo.png"
        alt="Kshetra Logo"
        onClick={speak}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 9999,
        }}
      />

      <Footer />
    </>
  );
}