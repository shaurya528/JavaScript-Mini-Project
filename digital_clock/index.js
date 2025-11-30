let hours = document.getElementById("hours")
let mins = document.getElementById("mins")
let sec = document.getElementById("sec")

let currentDate = new Date()
function updateClock() {
    let currentDate = new Date();
    hours.innerHTML = (currentDate.getHours() < 10 ? "0" : "") + currentDate.getHours();
    mins.innerHTML = (currentDate.getMinutes() < 10 ? "0" : "") + currentDate.getMinutes();
    sec.innerHTML = (currentDate.getSeconds() < 10 ? "0" : "") + currentDate.getSeconds();
  }
  
  updateClock(); // show time instantly
  setInterval(updateClock, 1000);
  