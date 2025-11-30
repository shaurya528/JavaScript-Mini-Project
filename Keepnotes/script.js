const noteTitle= document.getElementById("noteTitle");
const btn = document.getElementById("btn");
const textarea = document.getElementById("textarea")
const displaynotes = document.querySelector(".displayNotes")

function display (){
    const note = JSON.parse(localStorage.getItem("notes"))||[]
   
    displaynotes.innerHTML="";
    note.forEach(element => {
         const div= document.createElement("div");
         div.classList.add("note")
         div.innerHTML=`
        <h3>${element.title}</h3>
      <p>${element.content}</p>
      <button onclick="deleteNote(${element.id})">Delete</button>
      <button onclick=" Editnotes(${element.id})">Edit<button>
         
         `
         displaynotes.appendChild(div);
    });


   
    
}

function Editnotes(id){
   let note = JSON.parse(localStorage.getItem("notes"))||[];
   let newtitles = prompt("enter your title")
   let newcontents = prompt("enter your content")  
   note.forEach((index)=>{
    if(index.id==id){
        index.title= newtitles;
        index.content= newcontents
    }
   })
   localStorage.setItem("notes",JSON.stringify(note))
   display();

}
function deleteNote(value){
    let note=JSON.parse(localStorage.getItem("notes"))||[]
    note=note.filter((n)=>n.id!=value);
    localStorage.setItem("notes",JSON.stringify(note))
    display();
}




btn.addEventListener("click",()=>{
   let title = noteTitle.value.trim();
   let content = textarea.value.trim();


   if(!title ||!content){
    alert("please write title and content")
   };

   let notes = JSON.parse(localStorage.getItem("notes"))||[]

   const newNote=new Object();
   newNote.id=Date.now();
   newNote.title=title;
   newNote.content=content;

   notes.push(newNote);

   localStorage.setItem("notes",JSON.stringify(notes))


   noteTitle.value=" ";
   textarea.value=" "
   display();

})
