const inputEl = document.getElementById("do") ;
const buttonEl = document.getElementById("btn");
const tasksEl = document.getElementById('tasks');
// console.log(inputEl,buttonEl,tasksEl)
buttonEl.addEventListener("click",()=>{
    if (inputEl.value === "") {
        alert("please enter task");
    } else {
        const li=document.createElement("li");
        const text=document.createTextNode(inputEl.value);
        li.appendChild (text);
        tasksEl.appendChild(li);
        inputEl.value="";
    }

})