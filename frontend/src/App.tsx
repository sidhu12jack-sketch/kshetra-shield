import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Problem from "./pages/Problem";
import Solution from "./pages/Solution";
import Team from "./pages/Team";

export default function App() {
  const speak = () => {
    const text = "Hey I am Kshetra Logo";
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = navigator.language || "en-US";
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