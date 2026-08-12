function Trainers() {

  const trainers = [
    {
      image: "👨‍💻",
      name: "Arun Kumar",
      role: "React Developer",
      experience: "8+ Years Experience"
    },
    {
      image: "👩‍💻",
      name: "Priya Sharma",
      role: "UI/UX Designer",
      experience: "6+ Years Experience"
    },
    {
      image: "👨‍🏫",
      name: "Rahul Kumar",
      role: "Python Trainer",
      experience: "10+ Years Experience"
    },
    {
      image: "👩‍🏫",
      name: "Anitha Raj",
      role: "Data Analyst",
      experience: "7+ Years Experience"
    }
  ];

  return (
    <section className="page">

      <div className="section-badge">
        👨‍🏫 Learn From Experts
      </div>

      <h1 className="section-title">
        Our <span>Trainers</span>
      </h1>

      <p className="section-text">
        Learn from experienced professionals and industry experts.
      </p>

      <div className="trainer-container">

        {trainers.map((trainer) => (

          <div className="trainer-card" key={trainer.name}>

            <div className="trainer-image">
              {trainer.image}
            </div>

            <h2>
              {trainer.name}
            </h2>

            <h3>
              {trainer.role}
            </h3>

            <p>
              ⭐ {trainer.experience}
            </p>

            <button>
              View Profile
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Trainers;