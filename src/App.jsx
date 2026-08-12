import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Courses from "./components/Courses";
import Trainers from "./components/Trainers";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <div className="background">
          <span className="orb orb1"></span>
          <span className="orb orb2"></span>
          <span className="orb orb3"></span>
          <span className="orb orb4"></span>
        </div>

        <nav className="navbar">

          <Link to="/" className="logo">
            Learn<span>Hub</span>
          </Link>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/trainers">Trainers</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

        </nav>

        <main className="content">
          <Routes>

            <Route path="/" element={<Home />} />

            <Route
              path="/courses"
              element={<Courses />}
            />

            <Route
              path="/trainers"
              element={<Trainers />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;