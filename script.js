/* Save checklist */

let boxes=document.querySelectorAll("input[type=checkbox]");

boxes.forEach((box,i)=>{

box.checked=localStorage.getItem("task"+i)=="true";

box.addEventListener("change",()=>{

localStorage.setItem("task"+i,box.checked);

updateProgressBar();

});

});

/* Dark mode */

function toggleDark(){

document.body.classList.toggle("dark");

}

/* Reset List + Save History */

function resetList(){

boxes.forEach((box,i)=>{

box.checked=false;

localStorage.removeItem("task"+i);

});

/* Save Reset History */

let history=JSON.parse(localStorage.getItem("resetHistory")) || [];

let now=new Date().toLocaleString();

history.push("Reset on "+now);

localStorage.setItem("resetHistory",JSON.stringify(history));

displayHistory();

/* NEW FEATURE - save weekly report */

saveWeeklyReset();

updateProgressBar();

}

/* History Popup */

function toggleHistory(){

let popup=document.getElementById("historyPopup");

popup.classList.toggle("show");

displayHistory();

}

/* Display History */

function displayHistory(){

let list=document.getElementById("historyList");

let history=JSON.parse(localStorage.getItem("resetHistory")) || [];

list.innerHTML="";

history.forEach(item=>{

let li=document.createElement("li");

li.textContent=item;

list.appendChild(li);

});

}

/* Notification Permission */

if(Notification.permission!=="granted"){

Notification.requestPermission();

}

/* Reminder */

function checkReminder(){

let now=new Date();

let h=now.getHours();

let m=now.getMinutes();

if(h==8 && m==0){

notify("Morning Reminder","Check your room before leaving.");

}

if(h==22 && m==0){

notify("Night Reminder","Switch off everything in your room.");

}

}

function notify(title,message){

document.getElementById("status").innerText=title;

if(Notification.permission==="granted"){

new Notification(title,{body:message});

}

}

setInterval(checkReminder,30000);


/* =========================
NEW FEATURE : Progress Bar
========================= */

function updateProgressBar(){

let total = boxes.length;

let checked = [...boxes].filter(box => box.checked).length;

let percent = (checked/total)*100;

document.getElementById("progressBar").style.width = percent+"%";

}

updateProgressBar();


/* =========================
NEW FEATURE : Weekly Report
========================= */

function saveWeeklyReset(){

let data = JSON.parse(localStorage.getItem("weeklyReport")) || {};

let today = new Date().toLocaleDateString();

data[today] = (data[today] || 0) + 1;

localStorage.setItem("weeklyReport",JSON.stringify(data));

displayWeeklyReport();

}

function displayWeeklyReport(){

let data = JSON.parse(localStorage.getItem("weeklyReport")) || {};

let container = document.getElementById("weekData");

container.innerHTML="";

for(let date in data){

let p=document.createElement("p");

p.textContent = date+" : "+data[date]+" reset";

container.appendChild(p);

}

}

displayWeeklyReport();