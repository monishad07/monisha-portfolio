
export default function Certifications() {
  return (
      <section className="cert-section" id="certifications">
  <h2 className="cert-heading">Certifications & Achievements</h2>

  <div className="cert-grid">

    {/* Certifications */}
    <div className="cert-column">
      <p className="column-label">&gt; Certifications</p>

      <div className="cert-card">
        <span className="icon">◆</span>
        <p>JavaScript Fundamentals – Udemy</p>
      </div>

      <div className="cert-card">
        <span className="icon">◆</span>
        <p>Prompt Engineering – IBM</p>
      </div>

      <div className="cert-card">
        <span className="icon">◆</span>
        <p>SQL & Relational Databases – IBM</p>
      </div>

      <div className="cert-card">
        <span className="icon">◆</span>
        <p>Big Data Computing - NPTEL</p>
      </div>

      <div className="cert-card">
        <span className="icon">◆</span>
        <p>WordPress Development – Virtual Internship</p>
      </div>
    </div>

    {/* Achievements */}
    <div className="cert-column">
      <p className="column-label">&gt; Achievements</p>

      <div className="cert-card">
        <span className="icon star">★</span>
        <p>Finalist – TN Police Hackathon</p>
      </div>

      <div className="cert-card">
        <span className="icon star">★</span>
        <p>Built advanced forensic analytics system (TOR Vision)</p>
      </div>
    </div>

  </div>
</section>
  );
}
