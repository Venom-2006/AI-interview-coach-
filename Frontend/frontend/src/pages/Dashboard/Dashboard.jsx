import { useState } from "react";
import { useNavigate,Link} from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userinfo"));

  const handleGenerate = async () => {
    if (!role.trim()) {
      alert("Please describe your interview");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://ai-interview-coach-vlvy.onrender.com/api/interviews/generate",
        { role },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      if (response.data.success) {
        localStorage.setItem(
          "currentInterview",
          JSON.stringify(response.data)
        );

        navigate("/Interview");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to generate interview");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userinfo");
    localStorage.removeItem("currentInterview");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>AI Interview Coach</h1>

        <p className="welcome-text">
          Welcome, {userInfo?.name}
        </p>

        <textarea
          placeholder="Describe your interview (e.g. Software Engineer Intern at Google)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Interview"}
        </button>
        
        <button
  className="history-btn"
  onClick={() => navigate("/history")}
>
  View History
</button>
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;