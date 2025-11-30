const welcome = document.querySelector(".welcome_section")
const button = document.getElementById("start")
const names = document.getElementById("name")
const quizeArea = document.querySelector(".quizeArea")
const level = document.querySelector(".level")
const prizemoney = document.querySelector(".prize_money")
 let btn = document.querySelectorAll(".optionBtn");
 let currentwin=0;


const csQuestions = [
  {
    question: "What does 'CPU' stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Process Unit"],
    answer: "Central Processing Unit"
  },
  {
    question: "Which data structure operates on a 'Last-In, First-Out' (LIFO) basis?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    answer: "Stack"
  },
  {
    question: "What does 'HTML' stand for?",
    options: ["HyperText Markup Language", "High-Level Text Machine Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
    answer: "HyperText Markup Language"
  },
  {
    question: "In object-oriented programming, what is 'inheritance'?",
    options: [
      "A way to create new classes using details of existing classes",
      "A way to hide implementation details",
      "A way to bundle data and methods together",
      "A way to create multiple functions with the same name"
    ],
    answer: "A way to create new classes using details of existing classes"
  },
  {
    question: "What is the time complexity of a binary search algorithm in the worst case?",
    options: ["O(n)", "O(n^2)", "O(log n)", "O(1)"],
    answer: "O(log n)"
  },
  {
    question: "Which of these is NOT a programming language?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML"
  },
  {
    question: "What does 'SQL' stand for?",
    options: ["Strong Question Language", "Structured Query Language", "Simple Query Language", "Scripted Query Language"],
    answer: "Structured Query Language"
  },
  {
    question: "Which data structure uses a 'First-In, First-Out' (FIFO) method?",
    options: ["Stack", "Queue", "Tree", "Array"],
    answer: "Queue"
  },
  {
    question: "What does 'IP' stand for in the context of networking?",
    options: ["Internet Protocol", "Internal Protocol", "Internet Provider", "Internal Process"],
    answer: "Internet Protocol"
  },
  {
    question: "What is the primary purpose of an Operating System (OS)?",
    options: [
      "To browse the internet",
      "To manage computer hardware and software resources",
      "To create documents and spreadsheets",
      "To protect against viruses"
    ],
    answer: "To manage computer hardware and software resources"
  }
];


const prizePoll = [
  100,
  500,
  1000,
  2500,
  5000,
  10000,
  25000,
  50000,
  1000000
];
function showPrize(){
  console.log("lost working")
  prizePoll.reverse()
  for(let i=0;i<prizePoll.length;i++){
     let list = document.createElement("li");
     //list.className.add("hide")
     list.innerText= prizePoll[i];
     level.appendChild(list)
  }

}
 let currentQuestionIndex =0;
  let ques = document.querySelector("#ques");
   let currentquestion =csQuestions[currentQuestionIndex];
function showquestion(){
  ques.innerHTML= currentquestion.question;
  console.log(currentquestion.options)
  for(let i=0;i<btn.length;i++){
    console.log("option wirking")
    btn[i].textContent=currentquestion.options[i]
  }
  
}



button.addEventListener("click",()=>{
    let value = names.value.trim();
    if(value=="") return alert("please enter a name")
        else{ 
        welcome.classList.add("hide") 
        quizeArea.classList.remove("hide") 

    }
    console.log("welcome"+value+"!game start");
    prizemoney.classList.remove("hide")
    showPrize();
    showquestion()
    
   
})
function losse(){
  const dives = document.createElement("div");
  const para = document.createElement("h1")
  dives.classList.add("after")
  para.classList.add("para")
  const button =document.createElement("button");
  button.textContent= "Play Again"
  button.classList.add("play")
   const min = document.querySelector(".main");
   min.classList.add("hide")
   document.body.appendChild(dives)
   dives.appendChild(para)
   para.after(button)
   para.textContent=`cong! you have won ${currentwin} thank for play`;
   button.addEventListener("click",()=>{
    currentQuestionIndex=0;
    dives.remove()
    prizePoll.reverse()

    level.innerHTML="";
    currentquestion= csQuestions[currentQuestionIndex];

    min.classList.remove("hide")
    showPrize();
    showquestion()
   })
   

}
function win(){
  const dives = document.createElement("div");
  const para = document.createElement("h1")
  dives.classList.add("after")
  para.classList.add("para")
   const min = document.querySelector(".main");
   min.classList.add("hide")
   document.body.appendChild(dives)
   dives.appendChild(para)
   para.textContent=`cong! you have completed all level and won ${currentwin} thank for play`
}
function highlight(){
  let allLi= document.querySelectorAll(".level li");
   let activeindex= prizePoll.length-currentQuestionIndex-1;
   allLi.forEach((list)=>{
    list.classList.remove("active")
   })
   currentwin= parseInt(allLi[activeindex+1].textContent)
   if(activeindex>=0 && allLi[activeindex]){
     allLi[activeindex].classList.add("active");
     
     
   }

}
btn.forEach((bttn)=>{
   bttn.addEventListener("click",()=>{
    let currentAnswer = csQuestions[currentQuestionIndex];
    let current = bttn.textContent
    if(current==currentAnswer.answer){
      currentQuestionIndex++
      console.log(current)
      if(currentQuestionIndex<csQuestions.length-1){
        currentquestion=csQuestions[currentQuestionIndex]
showquestion();
highlight();
      }else{
        win()
      }
      
    }else{
      losse()
    }
  })
})
   
    
  