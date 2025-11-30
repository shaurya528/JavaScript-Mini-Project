const add_button=document.getElementById("add");
const overlay = document.getElementById('modalOverlay');
const popup = document.getElementById('afterAddPopup');
const closeBtn = document.getElementById('closePopup');
const saveTask = document.getElementById("saveTask");

 let isSelected =false;
 let selectedId= new Set();
 
const selectBtn = document.getElementById("selectMode");
const deleteSelectedBtn = document.getElementById("deleteSelected");



function savetolocal(first,second){
    let user_obj={
        id:Date.now(),
        Title:first,
        Discription:second
    }

    let Data= JSON.parse(localStorage.getItem('Task'))||[];
     Data.push(user_obj);
     localStorage.setItem('Task',JSON.stringify(Data))
      console.log("working fin")
}
function toggleSelect(id,liele){
    if(selectedId.has(id)){
        selectedId.delete(id);
        liele.classList.remove("selected")
    }else{
        selectedId.add(id);
        liele.classList.add("selected")
    }
}

function showlist(){
    const list = document.getElementById("list");
    list.innerHTML=""
    let data = JSON.parse(localStorage.getItem('Task'))||[];
    data.forEach(element => {
        const item = document.createElement("li");
        item.textContent=element.Title;
        list.appendChild(item)
         item.addEventListener('click',()=>{
          if(isSelected){
            toggleSelect(element.id,item)
          }
            
            showcontent(element)
            
            
         })
        
    });
    
}
selectBtn.addEventListener('click',()=>{
    isSelected=!isSelected;

    if(isSelected){
        deleteSelectedBtn.classList.remove("hide");
        
    }else{
        deleteSelectedBtn.classList.add("hide");
        selectedId.clear();

        document.querySelectorAll("#list li.selected").forEach(item=>{
            item.classList.remove("selected")
        })
    }
})
deleteSelectedBtn.addEventListener('click',()=>{
    if(selectedId.size===0){
        return alert("no element is selcted")
    }

    let data = JSON.parse(localStorage.getItem('Task'))||[];
    let newData = data.filter(value=> !selectedId.has(value.id))

    localStorage.setItem('Task', JSON.stringify(newData));
  selectedId.clear();
  isSelected = false;
  deleteSelectedBtn.classList.add('hide');

   showlist();
  document.querySelector(".right_side").innerHTML = "no task is open";
})



function addtask(){
    const input_title= document.getElementById("input_title");
    const text_input= document.getElementById("text_input");
    savetolocal(input_title.value,text_input.value);
    console.log(input_title.value);
    input_title.value=""
    text_input.value=""


}
function showcontent(item){
    const right=document.querySelector(".right_side")
    right.innerHTML=` <h1>${item.Title}</h1>
                <p>${item.Discription}</p>
                 <div class="actionBtns">
            <button id="editTask">Edit</button>
            <button id="deleteTask">Delete</button>
        </div>`      

        const deletetsk= document.getElementById("deleteTask")
        deletetsk.addEventListener('click',()=>{
            let data=JSON.parse(localStorage.getItem('Task'))||[];
            data=data.filter(e=>e.id!=item.id)
            localStorage.setItem('Task',JSON.stringify(data))

             document.querySelector(".right_side").innerHTML = "no task is open";
            showlist();
            
        })
        const editTask=document.getElementById('editTask')
        editTask.addEventListener('click',()=>{
              right.innerHTML = `
            <input id="editTitle" type="text" value="${item.Title}">
            <textarea id="editDesc">${item.Discription}</textarea>

            <div class="actionBtns">
                <button id="saveEdit">Save</button>
                <button id="cancelEdit">Cancel</button>
            </div>`



           const saveEdits=document.getElementById("saveEdit")
           saveEdits.addEventListener('click',()=>{
             let newtitle= document.getElementById("editTitle")
            let newdescriptio=document.getElementById("editDesc");
             let data=JSON.parse(localStorage.getItem('Task'))||[];
         const index=data.findIndex(t=>t.id===item.id);
           data[index].Title=newtitle.value;
           data[index].Discription=newdescriptio.value;

           localStorage.setItem('Task',JSON.stringify(data))
           showlist()
           showcontent(data[index])
           })

        })
    
}


saveTask.addEventListener('click',()=>{
     const input_title= document.getElementById("input_title")
    const text_input= document.getElementById("text_input");
    if(input_title.value.trim()==="" &&text_input.trim()===""){
        alert("ggggg")
    }else{
addtask();
     overlay.classList.remove("active")
   popup.classList.remove('active')
   showlist()
    }
    



})
showlist()



add_button.addEventListener("click",()=>{

     
   overlay.classList.add("active")
   popup.classList.add('active')
   
})

closeBtn.addEventListener('click',()=>{
   overlay.classList.remove("active")
   popup.classList.remove('active')  
})

