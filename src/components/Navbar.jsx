export default function Navbar() {
  return (
    <nav className="navbar">
  <div className="nav-container">
    <div className="logo">Monisha </div>

    <ul className="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#certifications">Certifications</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

    <a href="/public/MONISHA D_215_RESUME.pdf" download className="resume-btn nav-resume">
      Download Resume
    </a>
  </div>
</nav>
  );
}