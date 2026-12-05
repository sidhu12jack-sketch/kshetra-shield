import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Problem from "./pages/Problem";
import Solution from "./pages/Solution";
import Team from "./pages/Team";

export default function App() {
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
      <Footer />
       <button style={{ position: 'fixed', top: '20px', right: '20px', width: '100px', height: '100px', borderRadius: '50%', border: 'none', color: 'white', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', zIndex: 9999, background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 8px 20px rgba(0,0,0,0.30)', animation: 'blinkGlow 1.5s infinite' }}>Kshetra</button>

      <style>{`
        @keyframes blinkGlow {
          0% { opacity: 1; box-shadow: 0 0 10px rgba(16,185,129,0.4); }
          50% { opacity: 0.4; box-shadow: 0 0 30px rgba(16,185,129,0.9); }
          100% { opacity: 1; box-shadow: 0 0 10px rgba(16,185,129,0.4); }
        }
      `}</style>
    </>
  );
}
