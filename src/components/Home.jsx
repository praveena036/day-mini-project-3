function Home() {
  return (
    <section className="page home-page">

      <div className="hero-badge">
        🎓 Welcome to LearnHub
      </div>

      <h1 className="hero-title">
        Learn. Grow. <span>Succeed.</span>
      </h1>

      <p className="hero-text">
        Build your skills with expert trainers and
        industry-focused courses.
      </p>

      <div className="hero-buttons">

        <a href="/courses" className="main-button">
          Explore Courses 🚀
        </a>

        <a href="/trainers" className="second-button">
          Meet Trainers 👨‍🏫
        </a>

      </div>

      <div className="floating-items">

        <div className="float-item item1">
          📚
        </div>

        <div className="float-item item2">
          💻
        </div>

        <div className="float-item item3">
          🎓
        </div>

        <div className="float-item item4">
          🧠
        </div>

      </div>

    </section>
  );
}

export default Home;