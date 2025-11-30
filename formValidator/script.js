const names = document.querySelectorAll(".first");
function showError(element,show){
    if(show){
        element.classList.remove("hide");
        element.classList.add("unhide")
    }else{
         element.classList.add("hide");
        element.classList.remove("unhide")
    }
}
names.forEach((item)=>{
    const errorstatement= item.nextElementSibling
    item.addEventListener("input",()=>{
        let values= item.value.trim();
        if(values.length<2){
           showError(errorstatement,true)
        }else{
           showError(errorstatement,false)
        }
    })
})




const userName = document.querySelector("#username");
userName.addEventListener("input",()=>{
    let errorstatement=document.getElementById("username_Para")
    let userValue = userName.value
   if(userValue.length<6){
            showError(errorstatement,true)
        }else{
             showError(errorstatement,false)
        }
})
const email =document.getElementById("email");

function emailValidate(emails){
    const pattern = /^[a-zA-Z0-9._+%]+@[a-zA-Z0-9.-]+\.[a-zA-z]{2,}$/;
    return pattern.test(emails)

}

email.addEventListener("input",()=>{
     const values= emailValidate(email.value);
     const para= document.getElementById("emailpara")
     if(!values){
       showError(para,true)
     }else{
        showError(para,false)
     }
});

function passwwordValidate(pass){
    const patter =/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%&*!]).{8,}$/;
   return patter.test(pass)
}
const password =document.getElementById("password");
password.addEventListener("input",()=>{
    const validate = passwwordValidate(password.value)
    const para=document.getElementById("pass_para")

    if(!validate){
        showError(para,true)
    }else showError(para,false)
})
const number = document.getElementById("number");
number.addEventListener("input",()=>{
    const para = document.getElementById("num_para")
    if(number.value.length<10){
        showError(para,true)
    }else{
        showError(para,false)
    }
})

const question=document.querySelector(".question p");
const answer= document.getElementById("answer")
let ans=0;

function generate_question(){
    let first= Math.floor(Math.random()*20);
    let second=Math.floor(Math.random()*20);
    let ques = `${first} + ${second} =`;
     question.textContent=ques;
    ans = first+second;

}
answer.addEventListener("input",()=>{
    let inmputAnswer = answer.value;
    const para = document.getElementById("answer_para")
    if(inmputAnswer==ans){
        showError(para,false)
    }else{
        showError(para,true)
    }
})
generate_question();

