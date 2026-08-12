function Dashboard() {

  return (
    <section className="page dashboard-page">

      <div className="section-badge">
        📊 Student Dashboard
      </div>

      <h1 className="section-title">
        My <span>Dashboard</span>
      </h1>

      <p className="section-text">
        Track your learning progress and achievements.
      </p>

      <div className="stats-container">

        <div className="stat-card">
          <div className="stat-icon">
            📚
          </div>

          <h2>6</h2>

          <p>Courses Enrolled</p>
        </div>


        <div className="stat-card">
          <div className="stat-icon">
            ✅
          </div>

          <h2>3</h2>

          <p>Courses Completed</p>
        </div>


        <div className="stat-card">
          <div className="stat-icon">
            ⏱️
          </div>

          <h2>42</h2>

          <p>Learning Hours</p>
        </div>


        <div className="stat-card">
          <div className="stat-icon">
            🏆
          </div>

          <h2>5</h2>

          <p>Certificates</p>
        </div>

      </div>


      <div className="progress-box">

        <h2>
          Learning Progress
        </h2>

        <div className="progress-item">

          <div className="progress-header">
            <span>React JS</span>
            <span>85%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "85%" }}
            ></div>
          </div>

        </div>


        <div className="progress-item">

          <div className="progress-header">
            <span>JavaScript</span>
            <span>70%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "70%" }}
            ></div>
          </div>

        </div>


        <div className="progress-item">

          <div className="progress-header">
            <span>CSS</span>
            <span>90%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "90%" }}
            ></div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Dashboard;