export default function Projects() {
  return (
    <section id="projects">
      <div className="head reveal">
        <span className="eyebrow">Selected work</span>
        <h2>Projects</h2>
      </div>
      <div className="projects">
        <article className="card proj featured reveal delay-1">
          <div className="top">
            <span className="pill">Android</span>
            <small>MCA Final-Year Project</small>
          </div>
          <h3>Smart EV – EV Charging Station Locator</h3>
          <ul>
            <li>Developed an Android app that helps EV users find nearby charging stations and navigate to them.</li>
            <li>Implemented user signup/login with Firebase Authentication and stored station data (name, charging price) in Cloud Firestore.</li>
            <li>Integrated OpenStreetMap using osmdroid with location permission handling and live current location.</li>
            <li>Added station selection and route display to the chosen charging station; used OpenStreetMap (osmdroid) as a free alternative to Google Maps.</li>
          </ul>
          <div className="tags sm">
            <span>Kotlin</span>
            <span>Android Studio</span>
            <span>XML</span>
            <span>Firebase Auth</span>
            <span>Cloud Firestore</span>
            <span>osmdroid</span>
          </div>
        </article>

        <article className="card proj reveal delay-2">
          <div className="top">
            <span className="pill">Web</span>
            <small>UG Project</small>
          </div>
          <h3>Library Management Website</h3>
          <ul>
            <li>Built a web application with separate student and admin logins.</li>
            <li>Features include adding/deleting books, issuing/returning books, automatic fine calculation, an admin dashboard and admin ID card creation.</li>
          </ul>
          <div className="tags sm">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>PHP</span>
            <span>MySQL</span>
          </div>
        </article>
      </div>
    </section>
  );
}
