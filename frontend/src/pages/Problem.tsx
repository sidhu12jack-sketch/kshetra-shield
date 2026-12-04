import FeatureCard from "../components/FeatureCard";

export default function Problem() {
  const problems = [
    ["1", "Agricultural phishing", "Fraudsters copy subsidies, department portals, and farmer registration services."],
    ["2", "Identity theft", "Stolen identity records can be used for fraudulent applications and financial harm."],
    ["3", "Fake insurance schemes", "Unverified crop insurance links may collect premiums or personal data."],
    ["4", "Supply-chain risks", "Compromised supplier portals can disrupt procurement and operational systems."],
  ];

  return (
    <div className="content-page">
      <header className="page-hero">
        <span className="eyebrow">The problem</span>
        <h1>Farming is connected. <em>So are the threats.</em></h1>
        <p>Cybercriminals target urgency, trust, and limited digital awareness across agricultural communities.</p>
      </header>
      <section className="feature-grid">
        {problems.map(([icon, title, text]) => (
          <FeatureCard key={title} icon={icon} title={title} text={text} />
        ))}
      </section>
    </div>
  );
}
