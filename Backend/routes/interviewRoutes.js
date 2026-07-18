const express = require("express");
const router = express.Router();

const {protect} = require("../middleware/authMiddleware");

const{
    generateQuestions,
    evaluateAnswers,
    getHistory,

}= require("../controllers/interviewController");

router.post("/generate", protect, generateQuestions);

router.post("/evaluate", protect, evaluateAnswers);

router.get("/history", protect, getHistory);

module.exports = router;