export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="section-heading">Technical Skills</h2>
      <p className="section-subheading">Technologies I work with</p>

      <div className="skills-grid">

        <div className="card">
          <h3>Frontend</h3>
          <div className="tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>React.js</span>
            <span>Responsive Design</span>
          </div>
        </div>

        <div className="card">
          <h3>Backend (Currently Learning)</h3>
          <div className="tags">
            <span>Node.js</span>
            <span>PostrgreSql</span>
            <span>Fast API</span>
            <span>JWT</span>
          </div>
        </div>

        <div className="card">
          <h3>Programming Language</h3>
          <div className="tags">
            <span>Java</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="card">
          <h3>Database</h3>
          <div className="tags">
            <span>MongoDB</span>
            <span>SQL</span>
          </div>
        </div>

        <div className="card highlight">
          <h3>Analytics</h3>
          <div className="tags">
            <span>Pandas</span>
            <span>Numpy</span>
            <span>Streamlit</span>
            <span>PowerBI</span>
            <span>MS Excel</span>
          </div>
        </div>

        <div className="card">
          <h3>Tools</h3>
          <div className="tags">
            <span>GitHub</span>
            <span>VS Code</span>
            <span>WordPress</span>
          </div>
        </div>

      </div>
    </section>
  );
}