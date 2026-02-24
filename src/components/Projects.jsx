export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-heading">Projects</h2>
      <p className="section-subheading">
        Engineering intelligent systems with real-world impact
      </p>

      {/* PROJECT 1 */}
      <div className="project-row">
        <div className="project-card">
          <span className="project-tag">Full Stack</span>
          <span className="project-tag">In Progress</span>
          <h3>Gamified Constitutional Learning App</h3>
          <p>
            Built an interactive gamified learning platform for constitutional literacy
            featuring quizzes, level-based progression, and reward mechanics to
            maximize user engagement.
          </p>

          <div className="tech-stack">
            <span>MERN</span>
            <span>MongoDB</span>
            <span>Express</span>
            <span>React</span>
            <span>Node.js</span>
          </div>

         <a
  href="https://github.com/monishad07/Gamified_literacy_learning_app.git"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  View on GitHub →
</a>
        </div>

        <div className="project-image">
          <img src="/public/Gamified.png" alt="Gamified App" />
        </div>
      </div>

      {/* PROJECT 2 */}
      <div className="project-row reverse">
        <div className="project-card">
          <span className="project-tag highlight">Hackathon Finalist</span>
          <h3>TOR Vision</h3>
          <p>
            Developed a forensic analytics system correlating TOR node activity
            and traffic patterns to infer encrypted communication networks.
            Finalist – TN Police Hackathon.
          </p>

          <div className="tech-stack">
            <span>Data Analytics</span>
            <span>Network Analysis</span>
            <span>Python</span>
          </div>
          <a
  href="https://github.com/TORVision-Team/TORVision.git"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  View on GitHub →
</a>
        </div>

        <div className="project-image">
          <img src="/public/tor.jpeg" alt="TOR Vision" />
        </div>
      </div>

      {/* PROJECT 3 */}
      <div className="project-row">
        <div className="project-card">
          <span className="project-tag">Business Intelligence</span>
          <h3>Marketing Funnel & Conversion Analysis</h3>
          <p>
            Designed an interactive Power BI dashboard to analyze conversion rates,
            identify drop-off points, and optimize campaign ROI through
            actionable insights.
          </p>

          <div className="tech-stack">
            <span>Power BI</span>
            <span>DAX</span>
            <span>Data Analytics</span>
          </div>
          <a
  href="https://github.com/monishad07/FUTURE_DS_03.git"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  View on GitHub →
</a>
        </div>

        <div className="project-image">
          <img src="/public/market.png" alt="Marketing Dashboard" />
        </div>
      </div>

      {/* PROJECT 4 */}
      <div className="project-row reverse">
        <div className="project-card">
          <span className="project-tag">Machine Learning</span>
          <h3>Retail Rule Engine & ML Forecasting</h3>
          <p>
            Built a rule-based alert engine integrated with ML forecasting for
            profit-risk detection. Implemented Linear Regression for next-month
            profit prediction with confidence bands.
          </p>

          <div className="tech-stack">
            <span>Python</span>
            <span>Streamlit</span>
            <span>Scikit-learn</span>
            <span>Pandas</span>
          </div>
          <a
  href="https://github.com/monishad07/retail-business-rule-engine.git"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  View on GitHub →
</a>
        </div>

        <div className="project-image">
          <img src="/public/retail.png" alt="Retail ML" />
        </div>
      </div>

      {/* PROJECT 5 */}
      <div className="project-row">
        <div className="project-card">
          <span className="project-tag">Big Data</span>
          <h3>Chicago Crime Hotspot Prediction</h3>
          <p>
            Engineered a big-data pipeline using Apache Spark to process
            large-scale datasets. Applied KMeans clustering to identify
            high-risk zones and generated interactive crime heatmaps.
          </p>

          <div className="tech-stack">
            <span>Apache Spark</span>
            <span>PySpark</span>
            <span>MLlib</span>
            <span>Folium</span>
          </div>
          <a
  href="https://github.com/CrimeHostspotPrediction/crime-hotspot-prediction.git"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  View on GitHub →
</a>
        </div>

        <div className="project-image">
          <img src="/public/crime.png" alt="Crime Prediction" />
        </div>
      </div>
    </section>
  );
}