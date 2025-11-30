
console.log("js loaded")
const add_btn = document.getElementById("add_btn");
const listItem=document.getElementById("list_item");
const input = document.getElementById("text")
console.log("hii")

add_btn.addEventListener("click",createList)

function createList(){

    let inputValue= input.value.trim();
    if(inputValue=="") return alert("plese enter something")
        let item = document.createElement("li")
        let spanBtn = document.createElement("span")
        let delebtn = document.createElement("button")
        delebtn.textContent="delete"
        item.classList.add("item")
        item.textContent=inputValue
        listItem.appendChild(item)
        item.appendChild(spanBtn)
        spanBtn.appendChild(delebtn)
        item.addEventListener("click",()=>{
            if(item.classList.contains("done")){
                item.classList.remove("done")
            }else{
                item.classList.add("done")
            }
            
        })


        delebtn.addEventListener("click",()=>{
            item.remove();
        })
        input.value="";
}
    
