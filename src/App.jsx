import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  return (
    <>
      <Navbar />

      {/* Home Section (Hero Placeholder) */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-base-100"
      >
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">
            Welcome to <span className="text-primary">My Portfolio</span>
          </h1>
          <p className="max-w-xl mx-auto">
            I’m a MERN Stack Developer building projects like BudgetWise and
            DevTracker. Scroll down to see more 👇
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">About Me</div>

      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Divider */}
      <div className="divider">Projects</div>

      {/* Projects Section */}
      <section id="projects" className="py-12">
        <Projects />
      </section>

      {/* Future Sections (Profiles, Contact, Footer) */}
      <div className="divider">Profiles</div>
      <section id="profiles" className="py-12 text-center">
        <p className="text-gray-600">Profiles section coming soon... 👨‍💻</p>
      </section>

      <div className="divider">Contact</div>
      <section id="contact" className="py-12 text-center">
        <p className="text-gray-600">Contact form coming soon ✉️</p>
      </section>

      <footer className="footer footer-center p-4 bg-base-200 text-base-content">
        <aside>
          <p>
            © {new Date().getFullYear()} Dheeraj Mishra — Built with Vite +
            DaisyUI
          </p>
        </aside>
      </footer>
    </>
  );
}

export default App;
