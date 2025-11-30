const btn = document.getElementById("btn");
const category = document.querySelector(".categories")
const detail = document.querySelector(".details")
const overlay = document.querySelector(".overlay")
const addExpense = document.getElementById("addExpense")
const closes = document.getElementById("close")
const reset = document.getElementById("reset")
reset.addEventListener("click",()=>{
    localStorage.clear();
    location.reload();
})

function showPopup(){
    detail.classList.add("active")
    overlay.classList.add("active")
}
function hidePopup(){
    detail.classList.remove("active")
     overlay.classList.remove("active")

}
overlay.addEventListener("click",hidePopup)

closes.addEventListener("click",hidePopup)
btn.addEventListener("click",showPopup)

function loadUi(){
    return JSON.parse(localStorage.getItem("expense"))||[]
}
function savetoLocal(expense){
    localStorage.setItem("expense",JSON.stringify(expense))
}
function updateUI(expense){
    let total ={
        groceries: 0,
    shopping: 0,
    medical: 0,
    food: 0,
    other: 0
    }

    expense.forEach(element => {
        let amt= Number(element.amount);
        if(total.hasOwnProperty(element.categorie)){
            total[element.categorie]+=amt
        }
    });
    document.getElementById("groceriesValue").textContent = total.groceries
  document.getElementById("shoppingValue").textContent = total.shopping
  document.getElementById("medicalValue").textContent = total.medical
  document.getElementById("foodValue").textContent = total.food
  document.getElementById("otherValue").textContent = total.other
}


addExpense.addEventListener("click",()=>{
   const amount = document.getElementById("Amount");
   let rawamount = amount.value.trim();
   let categorie= document.getElementById("categories")
   let categorievalue = categorie.value;
   console.log(rawamount)
   console.log(categorievalue)
   let expense ={
    id:Date.now,
    amount:rawamount,
    categorie:categorievalue
   }
   let ex=loadUi();
    ex.push(expense)
  savetoLocal(ex)

  updateUI(ex)
  hidePopup();
  

  amount.value=""
 



   


})