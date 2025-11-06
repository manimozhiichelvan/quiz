import React, { useState } from 'react'

export default function Quiz() {

    
    
    const questions = [
        {
            id: 1,
            questionText: 'What is the capital of Tamilnadu?',
            answerOption1: 'salem',
            answerOption2: 'madurai',
            answerOption3: 'chennai',
            answerOption4: 'coimbatore',
            answer: 'chennai',
        },
        {
            id: 2,
            questionText: 'what is 1+1?',
            answerOption1: '1',
            answerOption2: '2',
            answerOption3: '3',
            answerOption4: '4',
            answer: '2',

        },
            {
                id: 3,
            questionText: 'what is the capital of india?',
            answerOption1: 'mumbai',
            answerOption2: 'delhi',
            answerOption3: 'kolkata',
            answerOption4: 'chennai',
            answer: 'delhi',
            },
            {
                id: 4,
            questionText: 'what is 2*3?',
            answerOption1: '5',
            answerOption2: '6',
            answerOption3: '7',
            answerOption4: '8',
            answer: '6',
            },
            {
                id: 5,
            questionText: 'what is 2/2?',
            answerOption1: '1',
            answerOption2: '2',
            answerOption3: '3',
            answerOption4: '4',
            answer: '1',
            },
            {
                     id: 6,
                

            questionText: 'what is 2%2?',
            answerOption1: '0',
            answerOption2: '1',
            answerOption3: '2',
            answerOption4: '3', 
            answer: '0',
            },
            {
                id: 7,
            questionText: 'what is 5-2?',
            answerOption1: '2',
            answerOption2: '3',
            answerOption3: '4',
            answerOption4: '5',
            answer: '3',
            },
            {
                id: 8,
            questionText: 'what is 10+10?',
            answerOption1: '15',
            answerOption2: '20',        
            answerOption3: '25',
            answerOption4: '30',
            answer: '20',

            },
            {
                id: 9,
            questionText: 'what is 100/10?',
            answerOption1: '5', 

            answerOption2: '10',
            answerOption3: '15',
            answerOption4: '20',    
            answer: '10',
            },
            {
                id: 10,
            questionText: 'what is 9*9?',
            answerOption1: '81',
            answerOption2: '72',
            answerOption3: '63',
            answerOption4: '54',
            answer: '81',
            }
        ];
        const symbol = ")"
        const questionList=questions.map((question) =>
            <center> <div>
                <h3>{question.id}{symbol}  {question.questionText}</h3>
                <ul>
                    <li><button onClick={checK} value={question.answerOption1}>{question.answerOption1}</button></li>
                    <li><button  onClick={checK} value={question.answerOption2} > {question.answerOption2}</button></li>
                    <li><button  onClick={checK} value={question.answerOption3} >{question.answerOption3}</button></li>
                    <li><button  onClick={checK} value={question.answerOption4} >{question.answerOption4}</button></li>
                </ul>
             </div>
             </center>
           );
           const [selectedAnswer, setSelectedAnswer] = useState('');
           const [score, setScore] = useState(0);
           const [currentQuestion,setCurrentQuestion]=useState(0);
           const [showScore,setShowScore]=useState(false);




    function checK(event){
        const value = event.target.value;
        setSelectedAnswer(value);


         if(value=== questions[currentQuestion].answer){
            setScore(prev => prev+1);
           }

           const next =currentQuestion+1;
           if(next < questions.length)
           {
            setCurrentQuestion(next);
           }
            else {
               setShowScore(true);
            }


           


    }
  return (
    <div>
      {showScore ?(<h2>Your score is: {score} </h2>):
      (<center> <div>
                <h3>{questions[currentQuestion].id}{symbol}  {questions[currentQuestion].questionText}</h3>
                <ul>
                    <li><button onClick={checK} value={questions[currentQuestion].answerOption1}>{questions[currentQuestion].answerOption1}</button></li>
                    <li><button  onClick={checK} value={questions[currentQuestion].answerOption2} > {questions[currentQuestion].answerOption2}</button></li>
                    <li><button  onClick={checK} value={questions[currentQuestion].answerOption3} >{questions[currentQuestion].answerOption3}</button></li>
                    <li><button  onClick={checK} value={questions[currentQuestion].answerOption4} >{questions[currentQuestion].answerOption4}</button></li>
                </ul>
             </div>
             </center>)}


         
      

    </div>
  )
}