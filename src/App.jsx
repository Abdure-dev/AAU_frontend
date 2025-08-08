import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import Dashboard from "./pages/dashboard.jsx";
import Books from "./pages/books.jsx";
import Members from "./pages/members.jsx";
import Genres from "./pages/genres.jsx";
import Staff from "./pages/staff.jsx";
import Borrow from "./pages/borrow.jsx";
import Return from "./pages/return.jsx";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/books" element={<Books />} />
        <Route path="/members" element={<Members />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/borrow" element={<Borrow />} />
        <Route path="/return" element={<Return />} />
      </Routes>
    </Router>
  );
}

export default App;
