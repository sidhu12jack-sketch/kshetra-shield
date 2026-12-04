const team = [
  { name: "Team Member", role: "Full-stack Developer", text: "Builds reliable product experiences and application infrastructure." },
  { name: "Team Member", role: "Frontend Engineer", text: "Creates accessible interfaces for agricultural communities." },
  { name: "Team Member", role: "Cybersecurity Lead", text: "Defines threat patterns and responsible security controls." },
];

export default function Team() {
  return (
    <div className="content-page">
      <header className="page-hero">
        <span className="eyebrow">Our team</span>
        <h1>Built for trust. <em>Designed for people.</em></h1>
      </header>
      <section className="team-grid">
        {team.map((member, index) => (
          <article className="team-card" key={index}>
            <div className="avatar" aria-hidden="true">{member.name.charAt(0)}</div>
            <h2>{member.name}</h2>
            <span>{member.role}</span>
            <p>{member.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
