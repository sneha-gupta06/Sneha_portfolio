import "./Home.css";
import { FaChalkboardTeacher,
  FaBookOpen,
  FaLaptopCode,
  FaBrain,
  FaCogs,
  FaTrophy } from "react-icons/fa";
import profile from "../assets/images/raygun_profile.jpeg";

function Home() {
  return (
    <section className="home">

      {/* HERO CARD */}
      <div className="home-card">
        <img className="profile-img" src={profile} alt="Profile" />

        <h1>Sneha Gupta</h1>
        <h3>Fullstack AI Student</h3>

        <p className="tagline">
        Engineering student passionate about learning, building, and innovating
        </p>
      </div>

      {/* EXPERIENCE SECTION */}
      <div className="experience-section">

        <h2 className="section-title"></h2>

        <div className="cards-grid">

          <div className="exp-card">
            <h3>
              <FaChalkboardTeacher style={{ marginRight: "8px" }} />
              Role
            </h3>
            <p>Full Stack AI student </p>
          </div>

          <div className="exp-card">
            <h3>
              <FaLaptopCode style={{ marginRight: "8px" }} />
              Practical Training
            </h3>
            <ul>
            <li>C Programming</li>
<li>Java Basics</li>
<li>HTML & CSS</li>
<li>Database Basics</li>
<li>GitHub</li>
            </ul>
          </div>

          <div className="exp-card highlight">
            <h3>
              <FaTrophy style={{ marginRight: "8px" }} />
              Impact
            </h3>
            <br/>
            <p>
            Passionate Computer Science student focused on building impactful projects and exploring  web development, and AI-driven solutions.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Home;