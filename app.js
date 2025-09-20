// Get references to DOM elements

const inputBox = document.getElementById("input");
const listContainer = document.querySelector(".list-container");
const listCompleted = document.querySelector(".list-completed");

// Function to add new items

function addItems() {
    if(inputBox.value === "") {
        alert("You Should Add Your Items !");
    } else {
        // Create a new list item
        let li = document.createElement("li");
        li.innerHTML = inputBox.value; 
        listContainer.appendChild(li);

        // Add a remove (×) button
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = ""; // clear the input field
    saveData(); // save updated lists to localStorage
}

// Event listener for the todo list
listContainer.addEventListener("click", function(e) {
   if(e.target.tagName === "LI") {
       e.target.classList.add("checked");
       const closeBtn = e.target.querySelector("span");
       if(closeBtn) closeBtn.remove();
       listCompleted.appendChild(e.target);
   } else if (e.target.tagName === "SPAN") {
       e.target.parentElement.remove();
   }
   saveData(); // save changes to localStorage
});

// Event listener for the completed list
listCompleted.addEventListener("click", function(e) {
   if(e.target.tagName === "LI") {
       e.target.classList.add("checked");
       const closeBtn = e.target.querySelector("span");
       if(closeBtn) closeBtn.remove();
       listCompleted.appendChild(e.target);
   } else if (e.target.tagName === "SPAN") {
       e.target.parentElement.remove();
   }
   saveData(); // save changes
});

// Function to save lists to localStorage
function saveData() {
    localStorage.setItem("todoData", listContainer.innerHTML);
    localStorage.setItem("completedData", listCompleted.innerHTML);
}

// Function to load saved lists from localStorage
function loaded() {
    listContainer.innerHTML = localStorage.getItem("todoData");
    listCompleted.innerHTML = localStorage.getItem("completedData");
}
loaded(); // call load function on page load

// Theme toggle elements
const switchTheme = document.getElementById("image"); 
const container = document.querySelector(".container"); 
const title = document.getElementsByTagName("h4"); 
const inputIcon = document.getElementById("input-icon");
const body  = document.body; 

// Event listener for theme switch
switchTheme.addEventListener("click", () => {
    container.classList.toggle("dark");
    const isDark = container.classList.contains("dark"); 

    if (isDark) {
        // If dark mode
        switchTheme.setAttribute("src", "imgs/sun-fill.svg"); 
        switchTheme.setAttribute("alt", "Dark Mode"); 
        container.style.backgroundColor = "#00416A"; 
        document.querySelectorAll("h4").forEach((title) => {
            title.style.color = "#fff"; 
        });
        inputIcon.style.backgroundColor = "#00416A"; 
        body.classList.add("dark-mode");
    } else {
        // If light mode
        switchTheme.setAttribute("src", "imgs/moon-regular-full.svg");
        switchTheme.setAttribute("alt", "Light Mode"); 
        container.style.backgroundColor = "#fff"; 
        document.querySelectorAll("h4").forEach((title) => {
            title.style.color = "black"; 
        });
        inputIcon.style.backgroundColor = "#00416A"; 
        body.classList.remove("dark-mode");
    }
});
