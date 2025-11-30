const button = document.querySelectorAll(".button")
const display = document.getElementById("display");
const operator = document.querySelectorAll(".operator");

button.forEach((item) => {
    item.addEventListener("click", (event) => {
        let value = event.target.value;
        if (value == "C") display.value = "";
        else if (value == "=") {

            try {
                display.value = eval(display.value)
            } catch {
                display.value = "error"
            }
        }else if (value=="Back"){
             display.value = display.value.slice(0,-1)
        }
        else{
            display.value +=value}
           
    })
})