function changeText(){
    document.getElementById("title").innerText="Text Changed Successfully!";
}

function changeTextColor(){
    document.getElementById("title").style.color="purple";
}
function changeColor(){
    document.getElementById("studentList").style.color="red";
}

let students=["Shree","Mythu","raji","ashu","shof","karun","narmu","nandhu"];

let ul=document.getElementById("studentList");

students.forEach(function(name){
    let li = document.createElement("li");
    li.innerText = name;
    ul.appendChild(li);
});