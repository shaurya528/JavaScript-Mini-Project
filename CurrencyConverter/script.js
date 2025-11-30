const currency =document.getElementById("foregin_currency");
const currencyoption = document.getElementById("currencyoption");
const btn = document.getElementById("btn");
const currencyoptionto = document.getElementById("currencyoptionto")



async function displayOption(custume_input){
    let values= await fetchApiOption();
   for(let code in values.conversion_rates){
    let options = document.createElement("option");
    options.value=code;
    options.textContent=code;
    custume_input.appendChild(options)
   }
   console.log("option loaded")
    
}
displayOption(currencyoption);
displayOption(currencyoptionto)

async function fetchapiwithvalue(curr){
    const API = `https://v6.exchangerate-api.com/v6/462393b066461f836b6b973e/latest/${curr}`;
   try{
    const option = await fetch(API);
    let data = option.json();
    return data;
   }catch(err){
    console.error(err)
   }
}

async function fetchApiOption(){
   const API = "https://v6.exchangerate-api.com/v6/462393b066461f836b6b973e/latest/INR";
   try{
    const option = await fetch(API);
    let data = option.json();
    return data;
   }catch(err){
    console.error(err)
   }
}
async function calculatevalue(currvalue,first,second) {
    const data =await fetchapiwithvalue(first);
    const firsRate=data.conversion_rates[second];
   let originalRate= currvalue*firsRate;
   return originalRate;
   
    

}
function swaplogic(){
    let temp=currencyoption.value;
    currencyoption.value= currencyoptionto.value;
     currencyoptionto.value=temp;
     console.log("SWap done")
 
    
}
const sw=document.querySelector(".arrow")
sw.addEventListener('click',swaplogic)



btn.addEventListener('click',async()=>{
    let currenyvalue = currency.value.trim();
    if(currenyvalue==0){
      alert("plese enter a valid number")
    }
   let rate= await calculatevalue(currenyvalue,currencyoption.value,currencyoptionto.value);
   let convert_currency = document.getElementById("convert_currency")
  convert_currency.value=rate

})

