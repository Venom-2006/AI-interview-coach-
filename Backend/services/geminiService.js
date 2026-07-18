const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash"
});


const generateInterviewQuestions = async (role) => {

    const prompt = `
    You are an expert technical interviewer.

    Generate 5 interview questions for the role:
    ${role}

    Return only JSON format:

    [
      {
        "question": "question text",
        "difficulty": "easy/medium/hard"
      }
    ]
    `;

 const result = await model.generateContent(prompt);

    let text = result.response.text();

    text = text.replace("```json", "");
    text = text.replace("```", "");

    return JSON.parse(text.trim());
};

const evaluateAnswer= async(question,answer)=>{
    const prompt = `
    You are an expert technical interviewer.

    Evaluate the following answer to the question and provide feedback: question -${question} 
    and answer is - ${answer}
        Evaluate the answer.

    Return ONLY JSON:

    {
      "score": 0,
      "feedback": "feedback text"
    }

    Score should be between 0 and 10.
    `;
    const result = await model.generateContent(prompt);
    let text =result.response.text();
      text = text.replace("```json", "");
    text = text.replace("```", "");

    return JSON.parse(text.trim());
}

module.exports = {
    generateInterviewQuestions,
    evaluateAnswer
};