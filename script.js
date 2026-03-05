if (Notification.permission !== "granted" && Notification.permission !== "denied") {
    Notification.requestPermission();
}

function setReminder(task, reminderTime){

    const reminderDate = new Date(reminderTime);
    const now = new Date();

    const delay = reminderDate - now;

    if(delay <= 0){
        alert("Please choose a future time");
        return;
    }

    setTimeout(function(){

        console.log("Reminder fired!");

        new Notification("Reminder", {
            body: task
        })

        const audio = new Audio("audio.mp3")
        audio.play()

    }, delay);



}

const createBtnRef = document.getElementById("createBtn");
const taskIdRef = document.getElementById("taskId");
const ulIdRef = document.getElementById("ulId")
const reminderInputRef = document.getElementById("reminderTime")



createBtnRef.addEventListener("click", function(){
    let value = taskIdRef.value.trim();

    if(taskIdRef.value == ""){
        alert("Please enter a Task!")
    }

    const reminderValue = reminderInputRef.value; 
    if(reminderValue !== ""){

        setReminder(value, reminderValue);
    
    const li = document.createElement("li");
    const editBtn = document.createElement("button")
    const delBtn = document.createElement("button")


    editBtn.style.height = "20px"
    editBtn.style.width = "60px"
    editBtn.textContent = "Edit"
    editBtn.style.color = "black"

    delBtn.style.height = "20px"
    delBtn.style.width = "60px"
    delBtn.textContent = "Delete"
    delBtn.style.color = "black"


    li.innerText = value

    
    li.appendChild(editBtn)
    li.appendChild(delBtn)
    ulIdRef.appendChild(li)


    
    taskIdRef.value = ""
    reminderInputRef.value = "";


    delBtn.addEventListener("click", function(){
        li.remove()
        delBtn.remove()
        delBtn = null
        
    })
    
}

ulIdRef.addEventListener("click", function(e) {
    if (e.target.textContent === "Delete") {
        e.target.parentElement.remove();
    }
})

taskIdRef.addEventListener("keydown", function(event){
    if(event.key == "Enter"){
        event.preventDefault() //good practice
        createBtnRef.click()
    }
})





})
