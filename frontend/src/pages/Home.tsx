import { Link } from "react-router-dom";
import UrlChecker from "../components/UrlChecker";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  const speak = () => {
    const text = "Hey I am Kshetra Logo";
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = navigator.language || "en-US";
    speechSynthesis.speak(utter);
  };
  return (
    <>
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
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Agricultural Cybersecurity</span>
          <h1>Protect Your Farm&apos;s <em>Digital Future.</em></h1>
          <p>
            Check suspicious links, identify potential cyber threats, and safeguard
            your agricultural data with Kshetra Shield.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#checker">Check a URL</a>
            <Link className="button text-button" to="/solution">Learn About Protection →</Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Agricultural security illustration">
          <div className="shield">
            <div className="shield-inner">KS</div>
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </div>
      </section>

      <div className="page-shell">
        <UrlChecker />

        <section className="how-section">
          <div className="section-heading">
            <span className="eyebrow">How it works</span>
            <h2>Three simple checks. One clearer decision.</h2>
          </div>
          <div className="feature-grid">
            <FeatureCard icon="01" title="Paste a URL" text="Enter any website or link you received through SMS, email, or social media." />
            <FeatureCard icon="02" title="Analyze patterns" text="Our engine checks the scheme, hostname, path, encoding, and known shorteners." />
            <FeatureCard icon="03" title="Review the risk" text="See a clear score and indicators to help you decide before interacting." />
          </div>
        </section>

        <section className="awareness">
          <div>
            <span className="eyebrow">Stay aware</span>
            <h2>Protect the information that protects your farm</h2>
          </div>
          <div className="awareness-grid">
            <article><b>01</b><h3>Verify scheme websites</h3><p>Confirm government domains before sharing Aadhaar, bank, or farm records.</p></article>
            <article><b>02</b><h3>Question urgent offers</h3><p>Treat unexpected subsidies and guaranteed discounts with caution.</p></article>
            <article><b>03</b><h3>Do not reuse passwords</h3><p>Use unique credentials for portals, email accounts, and banking services.</p></article>
          </div>
        </section>
      </div>
    </>
  );
}
