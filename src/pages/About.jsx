import attendanceImage from '../assets/attendance-illustration.svg';
import heroImage from '../assets/hero.png';

const featureImages = [
  {
    id: 1,
    title: 'Attendance Tracking',
    description: 'Keep student attendance organized in one digital register.',
    image: attendanceImage,
    alt: 'Digital student attendance list',
  },
  {
    id: 2,
    title: 'Attendance Analytics',
    description: 'Understand attendance patterns through visual reports.',
    image: heroImage,
    alt: 'Attendance analytics dashboard',
  },
  {
    id: 3,
    title: 'Verification',
    description: 'Explore QR-based verification in AttendEase.',
    image:  heroImage,
    alt: 'QR code verification on a phone',
  },
];


function About() {
  return (
    <main>

      {/* About Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About the System</span>

          <h1>
            Attendance management,
            <span className="gradient-text"> reimagined.</span>
          </h1>

          <p>
            AttendEase turns a manual attendance process into a clean digital workflow
            with verification, analytics and classroom engagement tools.
          </p>
        </div>
      </section>

      {/* Why AttendEase */}
      <section className="section">
        <div className="container split">

          <div>
            <span className="eyebrow">Why AttendEase?</span>

            <h2>A platform built for students and teachers</h2>

            <p>
              Our concept combines the core attendance features from the original
              landing-page brief with separate pages for the major tasks. Students can
              view attendance, teachers can mark it, and administrators can review patterns.
            </p>

            <div className="check-list">
              <p>✓ Digital attendance tracking</p>
              <p>✓ Secure registration and login</p>
              <p>✓ Anti-proxy verification concept</p>
              <p>✓ Attendance analytics</p>
              <p>✓ Random student selection wheel</p>
              <p>✓ Responsive interface on mobile, tablet and desktop</p>
            </div>
          </div>

          <div className="glass info-card">
            <div className="big-icon">📘</div>

            <h3>Simple. Secure. Smart.</h3>

            <p>
              Every page uses the same Poppins typography, blue-indigo visual language,
              cards, buttons and spacing so the whole project feels like one system.
            </p>

            <a className="btn btn-primary" href="/attendance">
              View Attendance
            </a>
          </div>

        </div>
      </section>

<section className="section image-gallery-section">
  <div className="container">

    <div className="section-head">
      <span className="eyebrow">Explore the features</span>
      <h2>See how AttendEase works</h2>
      <p>Explore the features of AttendEase.</p>
    </div>

    <div className="image-gallery-grid">
      {featureImages.map((feature) => (
        <article
          className="image-feature-card glass"
          key={feature.id}
        >
          <img src={feature.image} alt={feature.alt} />

          <div className="image-feature-copy">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>

        </article>
      ))}
    </div>

  </div>
</section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="container stats-grid">

          <div>
            <strong>01</strong>
            <span>Unified Theme</span>
          </div>

          <div>
            <strong>06+</strong>
            <span>Core Modules</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Responsive Layout</span>
          </div>

          <div>
            <strong>2s</strong>
            <span>Intro Loader</span>
          </div>

        </div>
      </section>

    </main>
  );
}

export default About;