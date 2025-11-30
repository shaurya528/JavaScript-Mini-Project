const Questions = [{
    question: "What does 'HTML' stand for?",
    answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "High Tech Modern Language", correct: false },
        { text: "Hyperlink and Text Markup Language", correct: false },
        { text: "Home Tool Markup Language", correct: false }
    ]
},
{
    question: "Which property is used in CSS to change the text color of an element?",
    answers: [
        { text: "font-color", correct: false },
        { text: "text-color", correct: false },
        { text: "color", correct: true },
        { text: "font-style", correct: false }
    ]
},
{
    question: "What is the correct way to declare a variable in JavaScript that cannot be reassigned?",
    answers: [
        { text: "let myVar = 10;", correct: false },
        { text: "var myVar = 10;", correct: false },
        { text: "const myVar = 10;", correct: true },
        { text: "variable myVar = 10;", correct: false }
    ]
},
{
    question: "What does 'API' stand for?",
    answers: [
        { text: "Application Programming Interface", correct: true },
        { text: "Advanced Programming Interface", correct: false },
        { text: "Application Process Integration", correct: false },
        { text: "Automated Programming Interface", correct: false }
    ]
}
];
const questionelement = document.getElementById('questions')
const answersBtns = document.getElementById('answer-button')
const nextbtn = document.getElementById('next-btn')


function resetState(){
    nextbtn.style.display="none";
    while(answersBtns.firstChild){
        answersBtns.removeChild(answersBtns.firstChild)
    }

}
function showQuestions(){
    resetState();
    let currentquestion =Questions[currentquestionindex];
    let quectionNumber = currentquestionindex+1;
    questionelement.innerHTML= quectionNumber+ ":"+ currentquestion.question;
currentquestion.answers.forEach(answer=>{
    const buttons = document.createElement("button");
    buttons.innerHTML=answer.text;
    buttons.classList.add('btn');
    answersBtns.appendChild(buttons);
    if(answer.correct){
        buttons.dataset.correct=answer.correct;
    }
    buttons.addEventListener('click',selectAnswer)
})
}
let currentquestionindex =0;
let score =0;
function startQuize(){
    currentquestionindex =0;
    score=0;
    nextbtn.innerHTML="NEXT";
    showQuestions();
}

function selectAnswer(e){
    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.correct==="true";
    if(iscorrect) {
        score++;
        selectedbtn.classList.add("correct");}
    else selectedbtn.classList.add("incorrect");
    Array.from(answersBtns.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add('correct')
        }
        button.disabled =true;

    })
    nextbtn.style.display="block"
}
function showscore(){
    resetState();
    questionelement.innerHTML=`you scored ${score} out of${Questions.length}`
    nextbtn.innerHTML="play Again";
    nextbtn.style.display="block";
}
function handleNextbtn(){
 currentquestionindex++;
 if(currentquestionindex<Questions.length){
    showQuestions()
 }else{
    showscore()
 }   
}
nextbtn.addEventListener('click',()=>{
    if(currentquestionindex<Questions.length){
        handleNextbtn();

    }else{
        startQuize();
    }
})
startQuize()




