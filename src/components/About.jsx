export default function About() {
  return (
    <section className="section" id="about">
  <h2 className="section-heading">About Me</h2>
  <p className="section-subheading">
    Get to know me better
  </p>

  <div className="about-grid">

    {/* LEFT CARD */}
    <div className="card about-card">
      <h3 className="about-title">Who I Am</h3>


      <p className="about-text">
        I am a pre-final year B.Tech Information Technology student with a strong 
interest in Frontend Development and Data Analytics. I have hands-on 
experience in building responsive web applications and analyzing data to 
extract meaningful insights.

      </p>

      <p className="about-text">
        Currently, I am expanding my technical expertise by learning and working 
with the MERN stack to develop full-stack applications. I am passionate 
about continuous learning and aim to build scalable, user-friendly, and 
data-driven solutions.
      </p>

      <div className="about-tags">
        <span>Frontend Developer</span>
        <span>Data Analyst</span>
        <span>MERN Learner</span>
      </div>
    </div>

    {/* RIGHT CARD */}
    <div className="card about-card highlight">
      <h3 className="about-title">Profile Snapshot</h3>

      <ul className="about-list">
        <li><strong>Education:</strong> B.Tech IT — Panimalar Engineering College</li>
        <li><strong>CGPA:</strong> 8.9 / 10</li>
        <li><strong>Location:</strong> Chennai, Tamil Nadu</li>
        <li><strong>Focus:</strong> Frontend Developer & Data Analyst</li>
        <li><strong>Soft Skills:</strong> Communication, Teamwork, Time Management, Adaptability</li>
      </ul>

      <div className="badge">Pre-Final Year Student</div>
    </div>

  </div>
</section>
  );
}