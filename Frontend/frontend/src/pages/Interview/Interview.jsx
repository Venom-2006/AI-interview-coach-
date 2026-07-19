import { useState } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import "./Interview.css";

const Interview = () => {
  const navigate = useNavigate();

  const interviewData = JSON.parse(
    localStorage.getItem("currentInterview")
  );

  const userInfo = JSON.parse(
    localStorage.getItem("userinfo")
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [totalscore,settotalscore]=useState(0);
  const questions = interviewData?.questions || [];

  const handleEvaluate = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://ai-interview-coach-vlvy.onrender.com/api/interviews/evaluate",
        {
          interviewId: interviewData.interviewId,
          questionId: questions[currentQuestion]._id,
          answer,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setScore(response.data.score);
      setFeedback(response.data.feedback);
      settotalscore(prev=>prev+response.data.score);
    } catch (error) {
      console.log(error);
      alert("Evaluation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setCurrentQuestion((prev) => prev + 1);
    setAnswer("");
    setScore(null);
    setFeedback("");
  };

  if (!questions.length) {
    return <h2>No interview found.</h2>;
  }

  if (currentQuestion >= questions.length) {
    return (
      <div className="interview-container">
        <div className="interview-card">
          <h1>Interview Completed 🎉</h1>
          <h1>Your total score is : {totalscore}/{questions.length * 10}</h1> 
          <button
            className="next-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back To Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-container">
      <div className="interview-card">

        <p className="question-count">
          Question {currentQuestion + 1} of {questions.length}
        </p>

        <h2>
          {questions[currentQuestion].question}
        </h2>

        <textarea
          placeholder="Type your answer..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        {!feedback ? (
          <button
            className="evaluate-btn"
            onClick={handleEvaluate}
            disabled={loading}
          >
            {loading ? "Evaluating..." : "Submit Answer"}
          </button>
        ) : (
          <>
            <div className="feedback-box">
              <h3>Score: {score}/10</h3>
              <p>{feedback}</p>
            </div>

            <button
              className="next-btn"
              onClick={handleNext}
            >
              Next Question
            </button>
          </>
        )}

      </div>
    </div>
  );
};

export default Interview;