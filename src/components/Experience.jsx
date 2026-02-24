export default function Experience() {
  return (
    <section className="section" id="experience">
      <h2 className="section-heading">Experience</h2>
      <p className="section-subheading">
        My professional journey & internship contributions
      </p>

      <div className="timeline">

        {/* MERN STACK INTERN */}
        <div className="timeline-item">
          <div className="timeline-left">
            <h4>UpToSkills</h4>
          </div>

          <div className="timeline-right">
            <span className="timeline-date">Ongoing</span>
            <h3>MERN Stack Developer Intern</h3>
            <ul>
              <li>Building full-stack applications using MERN technologies</li>
              <li>Developing responsive frontend interfaces</li>
              <li>Integrating backend APIs and managing MongoDB</li>
              <li>Contributing to an AI Tutor project (Frontend + Backend)</li>
            </ul>
          </div>
        </div>

        {/* AI TUTOR PROJECT */}
        <div className="timeline-item">
          <div className="timeline-left">
            <h4>UpToSkills</h4>
          </div>

          <div className="timeline-right">
            <span className="timeline-date">Ongoing</span>
            <h3>AI Tutor Project (Internship Contribution)</h3>
            <ul>
              <li>Developing interactive UI for AI-based learning modules</li>
              <li>Implementing backend APIs using Node.js & Express</li>
              <li>Managing authentication and database logic</li>
              <li>Ensuring scalable and maintainable architecture</li>
            </ul>
          </div>
        </div>

        {/* DATA ANALYSIS INTERN */}
        <div className="timeline-item">
          <div className="timeline-left">
            <h4>Future Interns</h4>
          </div>

          <div className="timeline-right">
            <span className="timeline-date">Ongoing</span>
            <h3>Data Analysis Intern</h3>
            <ul>
              <li>Creating real-world data analytics projects</li>
              <li>Building dashboards and visualization reports</li>
              <li>Applying ML models for predictive insights</li>
              <li>Performing business analysis and reporting</li>
            </ul>
          </div>
        </div>

        {/* WORDPRESS INTERN */}
        <div className="timeline-item">
          <div className="timeline-left">
            <h4>Gari Tech</h4>
          </div>

          <div className="timeline-right">
            <h3>WordPress Developer Intern</h3>
            <ul>
              <li>Developed responsive websites</li>
              <li>Implemented SEO basics</li>
              <li>Optimized performance and plugin configurations</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}