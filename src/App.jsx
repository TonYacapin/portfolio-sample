import './App.css';
import Comp1 from './Comp';


function App() {
  return (
    <div className="portfolio-container">
      <header className="portfolio-header">
        <img
          src="https://randomuser.me/api/portraits/men/1.jpg"
          alt="John Doe"
          className="profile-pic"
        />

        <Comp1 />
        <h1>Ton Yacapin</h1>
        <p>Full Stack Developer</p>
      </header>
      <section className="about">
        <h2>About Me</h2>
        <p>
          Hi! I'm John Doe, a passionate Full Stack Developer with experience in building web applications using React, Node.js, and other modern technologies. I love solving problems and creating efficient, scalable solutions.
        </p>
      </section>
      <section className="projects">
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Portfolio Website</strong> - A personal website to showcase my work and skills. Built with React and CSS.
          </li>
          <li>
            <strong>Task Manager App</strong> - A productivity app for managing daily tasks. Built with Node.js and MongoDB.
          </li>
          <li>
            <strong>E-commerce Platform</strong> - An online store with shopping cart and payment integration. Built with MERN stack.
          </li>
        </ul>
      </section>
      <section className="contact">
        <h2>Contact</h2>
        <p>
          Email: johndoe@example.com<br />
          LinkedIn: <a href="https://linkedin.com/in/johndoe" target="_blank" rel="noopener noreferrer">linkedin.com/in/johndoe</a>
        </p>
      </section>
    </div>
  );
}

export default App;
