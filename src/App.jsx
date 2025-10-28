import React from 'react';
import Header from './components/header.jsx';
import About from './components/about.jsx';
import Projects from './components/projects.jsx';
import Contact from './components/contact.jsx';
// Import file CSS của bạn (ví dụ: ./App.css)
import './App.css';
import backgroundImage from './assets/background.jpg';

function App() {
  return (
    <div className="portfolio-app" style={{ backgroundImage: `url(${backgroundImage})` }}>
      {/* Thanh điều hướng cố định */}
      <Header />

      {/* Nội dung chính của portfolio */}
      <main>
        {/* Component Giới thiệu */}
        <section id="about">
          <About />
        </section>

        {/* Component Dự án */}
        <section id="projects">
          <Projects />
        </section>

        {/* Component Liên hệ */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer (nếu cần) */}
      <footer>
        <p>© 2025 Peppa Beo. Making with React.</p>
      </footer>
    </div>
  );
}

export default App;