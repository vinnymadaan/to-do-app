const createBtnRef = document.getElementById("createBtn");
const taskIdRef = document.getElementById("taskId");
const ulIdRef = document.getElementById("ulId")

if(taskIdRef == ""){
    alert("Please enter a Task!")
}

taskIdRef.addEventListener("keydown", function(event){
    if(event.key == "Enter"){
        event.preventDefault() //good practice
        createBtnRef.click()
    }
})

createBtnRef.addEventListener("click", function(){
    let value = taskIdRef.value.trim()
    if(value == ""){
    alert("Please enter a Task!")
    return
}
    
    const li = document.createElement("li");
    const delBtn = document.createElement("button")
    delBtn.style.height = "20px"
    delBtn.style.width = "60px"
    delBtn.textContent = "Delete"
    delBtn.style.color = "black"


    li.innerText = value
    
    ulIdRef.appendChild(li)
    li.appendChild(delBtn)
    
    taskIdRef.value = ""

    delBtn.addEventListener("click", function(){
        li.remove()
        delBtn.remove()
        delBtn = null
        
    })
    
    
})





