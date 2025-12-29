
let input =document.getElementById("todo");
let btn =document.getElementById("btn");
let container =document.getElementById("todo-container");

btn.addEventListener("click",function(){
    let userInput=todo.value;
    let paragraph=document.createElement("p")
    paragraph.textContent=userInput;
    container.appendChild(paragraph)
    todo.value="";
})