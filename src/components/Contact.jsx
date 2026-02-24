import { Github, Linkedin, Mail, Download } from "lucide-react";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <h2 className="section-heading">Get In Touch</h2>
      <p className="section-subheading">
        Let's connect and build something great
      </p>

      <div className="contact-card">
        <p>
          I'm actively looking for opportunities where I can contribute,
          learn, and grow. Feel free to reach out!
        </p>

        <div className="contact-buttons">
          {/* GitHub */}
          <a
            href="https://github.com/monishad07"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn"
          >
            <Github size={18} /> GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/monishad07"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn"
          >
            <Linkedin size={18} /> LinkedIn
          </a>

          {/* Email */}
          <a
            href="mailto:monisha.it3@gmail.com"
            className="contact-btn"
          >
            <Mail size={18} /> Email
          </a>
        </div>

        {/* Resume Download */}
        <a href="/public/MONISHA D_215_RESUME.pdf" download className="resume-btn">
          <Download size={18} /> Download Resume
        </a>
      </div>
    </section>
  );
}