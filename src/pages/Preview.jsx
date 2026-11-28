export default function Preview({ onGetStarted, onSignIn }) {
  return (
    <div className="public-preview">
      <section className="landing-hero">
        <div className="landing-copy">
          <p className="eyebrow">LEARN TOGETHER. GROW TOGETHER.</p>
          <h1>Make every study session count.</h1>
          <p className="landing-lede">
            PayStud brings students and peer tutors together with practical tools for learning, teaching, and earning.
          </p>
          <div className="landing-actions">
            <button className="public-join" onClick={onGetStarted}>Join PayStud <span aria-hidden="true">→</span></button>
            <button className="landing-secondary" onClick={onSignIn}>I already have an account</button>
          </div>
          <p className="landing-footnote">Choose the path that fits you: student or tutor.</p>
        </div>
        <div className="landing-art" aria-hidden="true">
          <span className="landing-ring ring-outer" />
          <span className="landing-ring ring-inner" />
          <div className="landing-art-card">
            <span className="landing-art-mark">P</span>
            <span className="landing-art-caption">YOUR NEXT STEP</span>
            <strong>Learn<br />something new.</strong>
            <span className="landing-art-line" />
            <span className="landing-art-meta">STUDENT  <i />  TUTOR</span>
          </div>
          <span className="landing-spark spark-a">✦</span>
          <span className="landing-spark spark-b">✧</span>
        </div>
      </section>

      <section className="landing-section" id="features" aria-labelledby="features-title">
        <div className="landing-section-heading">
          <div>
            <p className="eyebrow">ONE SPACE, MORE WAYS TO PROGRESS</p>
            <h2 id="features-title">Built around how students learn</h2>
          </div>
          <p>Support for learners and the peers who teach them.</p>
        </div>
        <div className="landing-feature-grid">
          <article className="landing-feature-card">
            <span className="landing-feature-number">01</span>
            <h3>Find peer support</h3>
            <p>Get help from a student tutor when a course topic stops making sense.</p>
          </article>
          <article className="landing-feature-card">
            <span className="landing-feature-number">02</span>
            <h3>Make study resources</h3>
            <p>Turn your own class notes into a focused flashcard pack for review.</p>
          </article>
          <article className="landing-feature-card">
            <span className="landing-feature-number">03</span>
            <h3>Keep sessions protected</h3>
            <p>Session funds stay in escrow until the learner confirms the work is complete.</p>
          </article>
        </div>
      </section>

      <section className="landing-how" id="how-it-works" aria-labelledby="how-title">
        <div className="landing-how-heading">
          <p className="eyebrow">GET STARTED</p>
          <h2 id="how-title">Your next step starts here.</h2>
          <p>The course directory will be added when the subject list is ready.</p>
        </div>
        <div className="landing-steps">
          <div><span>01</span><strong>Choose your role</strong><small>Join as a student or tutor.</small></div>
          <div><span>02</span><strong>Find your focus</strong><small>Explore courses and learning tools.</small></div>
          <div><span>03</span><strong>Make progress</strong><small>Learn, teach, and build your skills.</small></div>
        </div>
      </section>

      <footer className="landing-footer">
        <div>
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>Start your PayStud journey.</h2>
        </div>
        <button className="public-join" onClick={onGetStarted}>Get started <span aria-hidden="true">→</span></button>
      </footer>
    </div>
  );
}
