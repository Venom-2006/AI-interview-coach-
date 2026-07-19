import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./History.css";

const History = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const userInfo = JSON.parse(
    localStorage.getItem("userinfo")
  );

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "https://ai-interview-coach-vlvy.onrender.com/api/interviews/history",
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setInterviews(response.data.interviews);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="history-container">
      <div className="history-card">

        <div className="history-header">
          <h1>Interview History</h1>

          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>
        </div>

        {loading ? (
          <p className="loading-text">
            Loading...
          </p>
        ) : interviews.length === 0 ? (
          <p className="empty-text">
            No interviews found.
          </p>
        ) : (
          <div className="history-list">
            {interviews.map((interview) => (
              <div
                className="history-item"
                key={interview._id}
              >
                <h3>{interview.role}</h3>

                <p>
                  Date:
                  {" "}
                  {new Date(
                    interview.createdAt
                  ).toLocaleDateString()}
                </p>

                <p>
                  Score:
                  {" "}
                  {interview.totalScore || 0}/{interview.questions.length * 10}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default History;