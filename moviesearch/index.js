const btn = document.getElementById("btn");

async function fetchAPI(movie){
     const API=`https://www.omdbapi.com/?t=${movie}%20&apikey=7a944a34`;
     try{
       const res= await fetch(API)
       const data=await res.json();
       if(data.Response=="False"){
         alert("movie not find")
       }
       console.log(data)
       createCard(data)
     }catch(err){
        throw new err
     }
     
    
}

function createCard(data) {
   const component = document.querySelector(".component");
 
   const card = `
     <div class="movie-card">
       <img src="${data.Poster}" alt="${data.Title}">
       <h1>${data.Title}</h1>
       <div class="movie-details">
         <h2>${data.Title}</h2>
         <p><strong>Year:</strong> ${data.Year}</p>
         <p><strong>Director:</strong> ${data.Director}</p>
         <p><strong>Description:</strong> ${data.Plot}</p>
       </div>
     </div>
   `;
 
   component.innerHTML += card;
 }
 

btn.addEventListener('click',()=>{
    const movie= document.getElementById("movie").value.trim();
   if(movie==""){
     alert("can't be empty")
   }
   console.log("api call")
 fetchAPI(movie);
 document.getElementById("movie").value="";
})
