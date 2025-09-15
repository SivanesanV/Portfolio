import './Skill.css'
const Skills = () => {
  return (
    <div>
      <h1 className="skill-head">My <span>Skill</span></h1>
      <section className="skills-section" id="skills-section">
        {/* Left - Technical Skills */}
        <div className="container1" id="skills">
          <h1 className="heading1">Technical Skills</h1>
          <div className="technical-bars">
            <div className="bar">
              <i style={{ color: "#c95d2e" }} className="bx bxl-html5"></i>
              <div className="info"><span>HTML</span></div>
              <div className="progress-line html">
                <span style={{ width: "90%" }} data-percent="90%"></span>
              </div>
            </div>

            <div className="bar">
              <i style={{ color: "#147bbc" }} className="bx bxl-css3"></i>
              <div className="info"><span>CSS</span></div>
              <div className="progress-line css">
                <span style={{ width: "70%" }} data-percent="70%"></span>
              </div>
            </div>

            <div className="bar">
              <i style={{ color: "#b0bc1e" }} className="bx bxl-javascript"></i>
              <div className="info"><span>JavaScript</span></div>
              <div className="progress-line js">
                <span style={{ width: "60%" }} data-percent="60%"></span>
              </div>
            </div>

            <div className="bar">
              <i style={{ color: "#69bcbc" }} className="bx bxl-react"></i>
              <div className="info"><span>React JS</span></div>
              <div className="progress-line react">
                <span style={{ width: "60%" }} data-percent="60%"></span>
              </div>
            </div>

            <div className="bar">
              <i style={{ color: "#14bc30" }} className="bx bxl-mongodb"></i>
              <div className="info"><span>MERN</span></div>
              <div className="progress-line mern">
                <span style={{ width: "40%" }} data-percent="40%"></span>
              </div>
            </div>

            <div className="bar">
              <i style={{ color: "#867b04" }} className="bx bx-data"></i>
              <div className="info"><span>SQL</span></div>
              <div className="progress-line sql">
                <span style={{ width: "50%" }} data-percent="50%"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Professional Skills */}
        <div className="container1" id="professional-skills">
          <h1 className="heading1">Professional Skills</h1>
          <div className="radial-bars">
            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-1" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">90%</div>
              <div className="text">Creativity</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-2" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">60%</div>
              <div className="text">Communication</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-3" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">65%</div>
              <div className="text">Problem Solving</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-4" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">80%</div>
              <div className="text">Teamwork</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
