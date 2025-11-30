const color = document.getElementById("color")
const hexValue = document.getElementById("hexValue")
const rgbValue=document.getElementById("rgbValue")
function hexToRgb(hex){
    let r = parseInt(hex.substring(1,3),16);
    let g = parseInt(hex.substring(3,5),16);
    let b = parseInt(hex.substring(5,7),16);
    return `(r${r},g${g},b${b})`;

}
function genertaternadom(){
    let randomnumber =Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
    let hex= `#${randomnumber}`
    let rgb = hexToRgb(hex);
    color.value= hex;
    hexValue.innerText= hex;
    rgbValue.innerText=rgb;
   
}
const btn = document.getElementById("randomBtn");
btn.addEventListener("click",genertaternadom)


color.addEventListener("input",(e)=>{
let hex = e.target.value;
hexValue.innerText=hex
let rgb = hexToRgb(hex);
rgbValue.innerText=rgb


}) 