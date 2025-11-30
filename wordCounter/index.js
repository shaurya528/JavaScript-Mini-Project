const input =document.querySelector("#input_input")
const wordCOunt= document.getElementById("word_count")
const charCOunt= document.getElementById("char_count")

function showcount(){
let trimed = input.value.trim();
let count = trimed.length
charCOunt.innerText= count
console.log(count)

let wcount = trimed.split(/\s+/g)
if(wcount!=0)
wordCOunt.innerText= wcount.length




}
input.addEventListener("input",showcount);