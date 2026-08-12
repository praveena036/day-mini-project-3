function Courses() {

  const courses = [
    {
      icon: "⚛️",
      name: "React JS",
      students: "1,250 Students",
      level: "Beginner"
    },
    {
      icon: "🌐",
      name: "Web Development",
      students: "2,100 Students",
      level: "Intermediate"
    },
    {
      icon: "🐍",
      name: "Python",
      students: "1,850 Students",
      level: "Beginner"
    },
    {
      icon: "☕",
      name: "Java",
      students: "1,430 Students",
      level: "Advanced"
    },
    {
      icon: "🎨",
      name: "UI / UX Design",
      students: "980 Students",
      level: "Intermediate"
    },
    {
      icon: "📊",
      name: "Data Analytics",
      students: "1,120 Students",
      level: "Advanced"
    }
  ];

  return (
    <section className="page">

      <div className="section-badge">
        📚 Learn New Skills
      </div>

      <h1 className="section-title">
        Popular <span>Courses</span>
      </h1>

      <p className="section-text">
        Choose from our wide range of professional courses.
      </p>

      <div className="course-container">

        {courses.map((course) => (

          <div className="course-card" key={course.name}>

            <div className="course-icon">
              {course.icon}
            </div>

            <span className="level">
              {course.level}
            </span>

            <h2>
              {course.name}
            </h2>

            <p>
              👥 {course.students}
            </p>

            <button>
              View Course
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Courses;