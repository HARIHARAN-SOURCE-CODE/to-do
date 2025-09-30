let inputuser = document.getElementById("input");
let addbtn = document.getElementById("addbtn");
let display = document.getElementById("display");
let taskstatus = document.getElementById("taskstatus");
let storedata = [];

function displays() {
    display.innerHTML = ""; 

    storedata.forEach((value, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${value.inputuser} ${value.taskstatus}`;
      
        let btndele = document.createElement("button");
        btndele.innerText = "delete";
        btndele.onclick = function () {
            storedata.splice(index, 1);
            displays(); 
        }
        // bootstrap 
        li.classList.add("list-group-item", "justify-content-between", "align-items-center");
        btndele.classList.add("btn", "btn-danger", "btn-sm");
        let span = document.createElement("span");
        
        span.innerText = "  ";
      
        display.appendChild(li);
          li.appendChild(span);
        li.appendChild(btndele);
       
    });
}

addbtn.addEventListener("click", (e) => {
    e.preventDefault();

    storedata.unshift({
        inputuser: inputuser.value,
        taskstatus: taskstatus.value
    });

    inputuser.value = "";
    taskstatus.value = "";
    displays();
});
