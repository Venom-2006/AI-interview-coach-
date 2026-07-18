const Interview = require("../models/Interview");
const { generateInterviewQuestions,evaluateAnswer } = require("../services/geminiService");

const generateQuestions = async(req,res)=>{

    try{

        const {role}=req.body;


        if(!role){
            return res.status(400).json({
                success:false,
                message:"Role is required"
            });
        }


        const questions = await generateInterviewQuestions(role);


        const interview = await Interview.create({
            user:req.user._id,
            role,
            questions
        });


        res.status(201).json({
            success:true,
            interviewId: interview._id,
            questions: interview.questions
        });


    }
    catch(error){
         console.error(error);
        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};
const evaluateAnswers=async(req,res)=>{
    console.log("evaluateAnswers called");
   try{
      const {
        interviewId,
        questionId,
        answer
      }=req.body;
      if(!interviewId || !questionId || !answer){
        return res.status(400).json({
            success:false,
            message:"All fields are required"
        });
      }
      const interview = await Interview.findById(interviewId);
      if(!interview){
        return res.status(404).json({
            success:false,
            message:"Interview not found"
        });
      }
      const question = interview.questions.id(questionId);
      if(!question){
        return res.status(404).json({
            success:false,
            message:"question not found"
        })
      };
      const evaluation = await evaluateAnswer(question.question,answer);
      question.answer=answer;
        question.score=evaluation.score;
        question.feedback=evaluation.feedback;
        interview.totalScore = interview.questions.reduce(
  (sum, q) => sum + q.score,
  0
);
        await interview.save();
        res.status(200).json({
            success:true,
            score:evaluation.score,
            feedback:evaluation.feedback
        });

   }
   catch(err){
      res.status(500).json({
        success:false,
        message:err.message
      });
   }
};

const getHistory=async(req,res)=>{
   try{
        const interviews = await Interview.find({user:req.user._id}).sort({createdAt:-1});
        res.status(200).json({
            success:true,
            interviews
        })
   }
   catch(err){
        res.status(500).json({ 
            success:false,  
            message:err.message 
        })
   }
}

module.exports={
    generateQuestions,
    evaluateAnswers,
    getHistory,
};