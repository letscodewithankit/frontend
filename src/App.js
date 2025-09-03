import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import './assets/css/style.css';
import Dashboard from "./pages/Dashboard";
import Instance from "./pages/Instance";
import Login from "./pages/login";



function App() {
  const isAuthenticated = !!localStorage.getItem("token"); // check if logged in

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        {/* <Route path="/register" element={<Register />} /> */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route path="/admin/instance" element={isAuthenticated ? <Instance/> : <Navigate to="/login"/>}/>
      </Routes>
    </Router>
  );
}

export default App;
