// Welcome UI part 
let welcomeUi = document.querySelector(".welcomeUi");
let enterBtn = document.querySelector(".enterBtn");

// First UI part
let fstinput = document.querySelector(".fstinput");
let fstbtn = document.querySelector(".fstbtn");
let fstuihedding = document.querySelector(".fstuihedding");
let fstUi = document.querySelector(".fstUi");

// Second UI part
let scndinput = document.querySelector(".scndinput");
let scndbtn = document.querySelector(".scndbtn");
let scnduihedding = document.querySelector(".scnduihedding");
let scndUi = document.querySelector(".scndUi");


// Welcome Button part
enterBtn.addEventListener("click", () => {

    welcomeUi.style.display = "none";
    fstUi.style.display = "block";

});

 
// First Button part 
fstbtn.addEventListener("click", () => {

    let playerone = fstinput.value;

    fstUi.style.display = "none";
    scndUi.style.display = "block";

    scnduihedding.innerHTML = "Welcome " + playerone + " 👋";

});