export default function Skills() {
  return (
    <section id="skills">
      <div className="head reveal">
        <span className="eyebrow">Toolbox</span>
        <h2>Skills</h2>
      </div>
      <div className="skills">
        <div className="card reveal delay-1">
          <h3>Programming</h3>
          <div className="tags sm">
            <span>Kotlin</span>
            <span>Python</span>
            <span>JavaScript</span>
            <span>PHP</span>
            <span>SQL</span>
          </div>
        </div>
        <div className="card reveal delay-2">
          <h3>Android &amp; Web / UI</h3>
          <div className="tags sm">
            <span>Android (XML layouts)</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>React.js</span>
          </div>
        </div>
        <div className="card reveal delay-3">
          <h3>Databases &amp; Cloud</h3>
          <div className="tags sm">
            <span>Firebase Authentication</span>
            <span>Cloud Firestore</span>
            <span>MySQL</span>
            <span>MongoDB</span>
          </div>
        </div>
        <div className="card reveal delay-4">
          <h3>Tools</h3>
          <div className="tags sm">
            <span>Android Studio</span>
            <span>VS Code</span>
            <span>GitHub</span>
            <span>Antigravity</span>
          </div>
        </div>
      </div>
    </section>
  );
}
