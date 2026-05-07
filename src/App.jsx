import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PatientsPage from "./pages/PatientsPage";
import "./styles/app.css";

const App = () => {
  return (
    <main>
      <nav>
        <Link to="/">Inicio</Link> | <Link to="/patients">Pacientes</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/patients" element={<PatientsPage />} />
      </Routes>
    </main>
  );
};

export default App;
