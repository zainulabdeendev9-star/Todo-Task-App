const taskInput = document.getElementById('task-input')
const taskAddBtn = document.getElementById('task-add-btn')
const taskList = document.getElementById('task-list')
let taskArray = localStorage.getItem('task-arr-data')?JSON.parse(localStorage.getItem('task-arr-data')): []
let isChecked = false

function taskAdd() {
    if(!taskInput.value) return
    const inputValue = taskInput.value;
    const taskObject= {
        inputValue:inputValue,
        isChecked:isChecked
    }
    taskArray.push(taskObject)
    storeItem()
    valideList()
}
function renderList() {
    taskList.innerHTML = ''
    taskInput.value = ''
    taskArray.forEach((taskItem,taskIndex)=>{
        const taskElement = document.createElement('li')
        const checkBox = document.createElement('input')
        const deleteBtn = document.createElement('button')
        const taskContent = document.createElement('p')
        deleteBtn.textContent = 'Delete'
        deleteBtn.classList.add('sml-btn')
        deleteBtn.addEventListener('click',()=>{
            deleteTask(taskElement)
        })
        checkBox.setAttribute('type','checkbox')
        checkBox.checked = taskItem.isChecked
        checkBox.addEventListener('change',(e)=>{ 
            checkTask(e)
        })
        if(taskItem.isChecked){
            taskElement.classList.add('checked')
            taskContent.classList.add('checked')
        }
        taskContent.textContent = taskItem.inputValue
        taskElement.append(checkBox,taskContent,deleteBtn)
        taskElement.classList.add('task-item')
        taskElement.dataset.index = taskIndex
        taskList.appendChild(taskElement)
    })
}

function deleteTask(taskElement) {
    taskElement.style.opacity = '0'
    setTimeout(() => {
        taskArray.splice(parseInt(taskElement.dataset.index),1)
        storeItem()
        taskElement.remove()
        valideList()
        
    }, 500);
}

function valideList() {
    if(!taskArray.length){
        taskList.innerHTML = '<p>No Tasks Yet</p>'
    }else{
        renderList()
    }
}

function checkTask(e) {
        const parent = e.target.closest('.task-item')
        const p = parent.querySelector('p')
        parent.classList.toggle('checked')
        p.classList.toggle('checked')
        taskArray[parseInt(parent.dataset.index)].isChecked = e.target.checked
        storeItem()
}
localStorage.clear()

function storeItem() {
    localStorage.setItem('task-arr-data',JSON.stringify(taskArray))
}

taskAddBtn.addEventListener('click',taskAdd)
taskInput.addEventListener('keydown',(e)=>{
    if(e.key === "Enter"){
        taskAdd()
    }
})

valideList()