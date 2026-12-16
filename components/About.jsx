export default function About() {
  return (
    <section id="about">
      <div className="head reveal">
        <span className="eyebrow">About me</span>
        <h2>Learning fast, building real things</h2>
      </div>
      <div className="about">
        <div className="about-text reveal delay-1">
          <p>
            I’m a final-year MCA student with hands-on experience in Android app development using Kotlin, Firebase and OpenStreetMap, along with a strong web foundation in HTML, CSS, JavaScript, PHP and MySQL.
          </p>
          <p>
            I built a complete EV charging station locator and completed a web development internship. I’m seeking an Android Developer or Full Stack Developer role, and I’m open to internships and entry-level opportunities where I can learn quickly and contribute to the team.
          </p>
        </div>
        <div className="edu">
          <div className="card reveal delay-1">
            <small>2025 – 2027</small>
            <h3>Master of Computer Applications</h3>
            <p>Manonmaniam Sundaranar University, Tirunelveli</p>
          </div>
          <div className="card reveal delay-2">
            <small>2022 – 2025</small>
            <h3>Bachelor of Computer Applications</h3>
            <p>Sri Parasakthi College for Women, Courtallam · First Class · CGPA 6.64</p>
          </div>
          <div className="card reveal delay-3">
            <small>July 2024</small>
            <h3>Introduction to MongoDB for Students</h3>
            <p>Certification · GUVI</p>
          </div>
        </div>
      </div>
    </section>
  );
}
