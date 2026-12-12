
const featureImages = [
  {
    id: 1,
    title: 'Attendance Tracking',
    description: 'Keep student attendance organized in one digital register.',
    type: 'attendance',
  },
  {
    id: 2,
    title: 'Attendance Analytics',
    description: 'Understand attendance patterns through visual reports.',
    type: 'analytics',
  },
  {
    id: 3,
    title: 'Verification',
    description: 'Explore QR-based verification in AttendEase.',
    type: 'verification',
  },
];

function FeatureIllustration({ type }) {
  return (
    <div className={`feature-artwork ${type}`}>
      {type === 'attendance' && (
        <svg viewBox="0 0 400 220" role="img" aria-label="Student attendance list">
          <rect x="90" y="20" width="220" height="180" rx="16" fill="#fff" />
          <rect x="112" y="40" width="176" height="25" rx="6" fill="#e8edff" />
          <circle cx="130" cy="52" r="5" fill="#4169e1" />
          <rect x="145" y="48" width="95" height="7" rx="3" fill="#4169e1" />

          {[85, 120, 155].map((y, i) => (
            <g key={i}>
              <circle cx="130" cy={y} r="10" fill="#dce6ff" />
              <rect x="150" y={y - 4} width="75" height="7" rx="3" fill="#a7b5d8" />
              <rect x="245" y={y - 9} width="42" height="18" rx="9" fill="#d1fae5" />
              <path d={`M258 ${y} l4 4 l7 -8`} stroke="#159b68" strokeWidth="2.5" fill="none" />
            </g>
          ))}
        </svg>
      )}

      {type === 'analytics' && (
        <svg viewBox="0 0 400 220" role="img" aria-label="Attendance analytics chart">
          <rect x="65" y="20" width="270" height="180" rx="16" fill="#fff" />
          <rect x="88" y="38" width="95" height="9" rx="4" fill="#4169e1" />
          <rect x="88" y="57" width="55" height="6" rx="3" fill="#cbd5e1" />

          {[65, 95, 125, 155].map((y, i) => (
            <line key={i} x1="95" y1={y} x2="305" y2={y}
              stroke="#e5eaf5" strokeWidth="1" />
          ))}

          {[55, 85, 115, 145, 105, 165, 130].map((h, i) => (
            <rect key={i}
              x={105 + i * 27}
              y={165 - h}
              width="17"
              height={h}
              rx="5"
              fill={i % 2 === 0 ? '#4169e1' : '#8b5cf6'}
            />
          ))}

          <path d="M100 173 H305" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      )}

      {type === 'verification' && (
        <svg viewBox="0 0 400 220" role="img" aria-label="QR code verification">
          <rect x="130" y="10" width="140" height="200" rx="22" fill="#fff" stroke="#4169e1" strokeWidth="4" />
          <rect x="145" y="30" width="110" height="120" rx="8" fill="#eef2ff" />

          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={155 + i * 55} y="40" width="35" height="35" rx="4" fill="#4169e1" />
              <rect x={163 + i * 55} y="48" width="19" height="19" fill="#fff" />
            </g>
          ))}

          <rect x="155" y="90" width="15" height="15" fill="#4169e1" />
          <rect x="180" y="90" width="15" height="15" fill="#4169e1" />
          <rect x="205" y="90" width="15" height="15" fill="#4169e1" />
          <rect x="230" y="90" width="15" height="15" fill="#4169e1" />
          <rect x="155" y="115" width="15" height="15" fill="#4169e1" />
          <rect x="205" y="115" width="15" height="15" fill="#4169e1" />

          <circle cx="200" cy="177" r="13" fill="#d1fae5" />
          <path d="M193 177 l5 5 l9 -10" stroke="#159b68" strokeWidth="3" fill="none" />
        </svg>
      )}
    </div>
  );
}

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
          <FeatureIllustration type={feature.type} />
          <div className="image-feature-copy">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>

        </article>
      ))}
    </div>

  </div>
</section>

      {/* Benefits */}
<section className="section benefits-section">
  <div className="container">

    <div className="section-head">
      <span className="eyebrow">Why choose AttendEase?</span>
      <h2>Designed for Better Attendance Management</h2>
      <p>Making everyday attendance tasks simpler and more organized.</p>
    </div>

    <div className="benefits-grid">

      <article className="benefit-card">
        <div className="benefit-icon">📋</div>
        <h3>Simplified Tracking</h3>
        <p>
          Manage student attendance through an organized digital interface.
        </p>
      </article>

      <article className="benefit-card">
        <div className="benefit-icon">📊</div>
        <h3>Clear Insights</h3>
        <p>
          Understand attendance patterns through visual analytics and reports.
        </p>
      </article>

      <article className="benefit-card">
        <div className="benefit-icon">📱</div>
        <h3>Easy Verification</h3>
        <p>
          Explore QR-based attendance verification for a more structured workflow.
        </p>
      </article>

    </div>
  </div>
</section>

    </main>
  );
}

export default About;