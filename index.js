const myButton = document.querySelector("#myBtn");
const myInput = document.querySelector("#my-input");
const myNewTask = document.querySelector("#new-task");

let tasks = [];


const savedData = localStorage.getItem('mySavedTasks');
if (savedData) {
    tasks = JSON.parse(savedData);
    tasks.forEach(function(taskText){
        createTaskElement(taskText);
    });
}


myButton.addEventListener('click', function() {
    let myValue = myInput.value.trim();

    if (myValue === "") {
        alert('input a task');
        return;
    }
    
    tasks.push(myValue);
    localStorage.setItem('mySavedTasks', JSON.stringify(tasks));
    

    createTaskElement(myValue);
    

    myInput.value = "";
});


function createTaskElement(taskText) {
    let newTask = document.createElement('li');
    newTask.textContent = taskText; 


    newTask.addEventListener('click', function(){
        newTask.classList.toggle('completed'); 
    });

    const deleteBtn = document.createElement("button"); 
    deleteBtn.textContent = "Clear"; 

    deleteBtn.addEventListener('click', function(event){

        event.stopPropagation(); 
        

        newTask.remove(); 
        

        let index = tasks.indexOf(taskText);
        if (index > -1) {
            tasks.splice(index, 1);
        }
        

        localStorage.setItem('mySavedTasks', JSON.stringify(tasks));
    });


    newTask.appendChild(deleteBtn); 
    myNewTask.appendChild(newTask); 
}