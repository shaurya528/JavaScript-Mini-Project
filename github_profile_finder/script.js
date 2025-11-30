const user_input=document.getElementById("user")
const btn = document.getElementById("bn");
const para = document.querySelector(".para")
const profileSection= document.getElementById("profile_section")


async function fetchUser(user){
    const APIURL= "https://api.github.com/users/";
  try{
     let response = await fetch(APIURL+user);
     if(!response.ok){
        throw new Error("not found")
        para.classList.remove("para")
     }
     let data = await response.json();
     return data;
     
  }catch(err){
    throw err;
   para.classList.remove("hide")
  }

}
function displayProfile(user) {
  profileSection.innerHTML = `
    <div class="profile-card">
      <img src="${user.avatar_url}" alt="${user.login}">
      <div>
        <h2>${user.name || user.login}</h2>
        <p>${user.bio || "No bio available"}</p>
        <p>🌍 ${user.location || "Unknown"}</p>
        <p>📦 Public Repos: ${user.public_repos}</p>
        <p>👥 Followers: ${user.followers} | Following: ${user.following}</p>
        <a href="${user.html_url}" target="_blank">View Profile</a>
      </div>
    </div>
  `;
}
user_input.addEventListener('focus',()=>{
    profileSection.innerHTML=""
})


btn.addEventListener('click',async()=>{
let data = user_input.value.trim();
let values;

try{
    let result = await fetchUser(data);
    displayProfile(result)
}catch(err){
    para.classList.remove("hide")

}

user_input.value=" "



})