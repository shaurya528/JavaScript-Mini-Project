const inputslider = document.getElementById('range');
const slidervalue = document.getElementById('Password-value');
const passBox = document.getElementById('passBox');
const lowercase = document.getElementById('lowercase');
const uppercase = document.getElementById('uppercase');
const Number = document.getElementById('Number');
const Symbol = document.getElementById('Symbol');
const btn = document.getElementById('btn');

slidervalue.textContent = inputslider.value;

inputslider.addEventListener('input', () => {
  slidervalue.textContent = inputslider.value;
});

btn.addEventListener('click',()=>{
    passBox.value= generatePassword();
})
//function declarationfu
let upperchar="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerchar ='abcdefghijklmnopqrstuvwxyz'
let allnu ='0123456789'
let allsy ="!@#$%&*"
function generatePassword(){
    let genpass=""
    let allChars = ""
    allChars += lowercase.checked ? lowerchar:""
    allChars += uppercase.checked ? upperchar:""
    allChars += lowercase.checked ? allnu:""
    allChars += Symbol.checked ? allsy:""

    if(allChars==""||allChars.length==0){
        return genpass
    }

    for(let i=1;i<=inputslider.value;i++){
        genpass += allChars.charAt(Math.floor(Math.random()*allChars.length))
    }
    return genpass

    // upperchar.charAt(Math.floor(Math.random()*upperchar.length))
    // return genpass
}
// for copy password 
/* icon.addeeventlistner('click',()=>{
    if(passBox.value!=0||passBox.value.length>=1){
    navigatorn.clipboard.writeText(passBox.value)}
    copyIcon.title="password copied"(for massage)
    })*/
   // we can also use settimeout
