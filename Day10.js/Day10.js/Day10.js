// ================================
// Day 10: Event Handling
// ================================

// ---------- Activity 1: Basic Event Handling ----------

// Task 1: Click event to change paragraph text
document.getElementById("btn").addEventListener("click", function () {
    document.getElementById("para").textContent = "Button was clicked!";
});

// Task 2: Double-click event to toggle image visibility
document.getElementById("image").addEventListener("dblclick", function () {
    if (this.style.display === "none") {
        this.style.display = "block";
    } else {
        this.style.display = "none";
    }
});

// ---------- Activity 2: Mouse Events ----------

// Task 3: Mouseover event
let box = document.getElementById("box");
box.addEventListener("mouseover", function () {
    box.style.backgroundColor = "orange";
});

// Task 4: Mouseout event
box.addEventListener("mouseout", function () {
    box.style.backgroundColor = "lightblue";
});

// ---------- Activity 3: Keyboard Events ----------

// Task 5: Keydown event
document.getElementById("inputBox").addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
});

// Task 6: Keyup event
document.getElementById("inputBox").addEventListener("keyup", function () {
    document.getElementById("inputText").textContent = this.value;
});

// ---------- Activity 4: Form Events ----------

// Task 7: Form submit event
document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault(); // stop page reload

    let formData = this.username.value;
    console.log("Form data:", formData);
});

// Task 8: Change event on dropdown
document.getElementById("dropdown").addEventListener("change", function () {
    document.getElementById("selectedValue").textContent =
        "Selected: " + this.value;
});

// ---------- Activity 5: Event Delegation ----------

// Task 9: Click event using event delegation
document.getElementById("list").addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        console.log("Clicked item:", event.target.textContent);
    }
});

// Task 10: Event delegation for dynamically added elements
let count = 3;
document.getElementById("addItem").addEventListener("click", function () {
    let li = document.createElement("li");
    li.textContent = "Item " + count;
    document.getElementById("list").appendChild(li);
    count++;
});
