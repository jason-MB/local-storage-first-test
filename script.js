let taskList = document.getElementById("tasks")

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(function(taskText){
    afficherTache(taskText);
});
majCompteur();
function majCompteur() {
    let compteurElement = document.querySelector(".compt");
    let toutesLesTaches = taskList.children;
    let restantes = 0;
    for (let i=0; i<toutesLesTaches.length; i++){
        if (!toutesLesTaches[i].classList.contains("selected")){
            restantes++;
        }
    }
    compteurElement.innerHTML = restantes + " tâche(s) restante(s)";
}


function addTask(){
    let taskInput = document.getElementById("inputTask")
    let taskText = taskInput.value;
    if (taskText === "" || taskText === null){
        return;
    }

    tasks.push(taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    afficherTache(taskText);
    taskInput.value = "";
    majCompteur();

}


function afficherTache(taskText){
    let li = document.createElement("li")

    let span = document.createElement("span")
    span.innerHTML = taskText;

    let deleteBTN = document.createElement("button")

    deleteBTN.innerHTML = "supprimer"

    deleteBTN.onclick = function(){
        deleteTask(li, taskText)
    }
    li.onclick = function(){
        li.classList.toggle("selected")
        majCompteur();
    }
    li.appendChild(span);
    li.appendChild(deleteBTN);

    taskList.appendChild(li)

    
    

}

function deleteTask(task, taskText){
    taskList.removeChild(task);

    let index = tasks.indexOf(taskText);
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    majCompteur();
}


