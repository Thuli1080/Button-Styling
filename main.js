
let index = 0
    document.getElementById("decrease").addEventListener("click", function(){
        index = index-1
        document.getElementById("count").textContent = index
    })
    
        document.getElementById("increase").addEventListener("click", function(){
        index = index+1
        document.getElementById("count").textContent = index
    })

    

let headings = document.querySelectorAll(".heading");
let colours = ["skyblue", "red", "black"];
let headingsIndex = 0; 

document.getElementById("headclass").addEventListener("click", function() {
    // Apply colors to each heading
    headings[0].style.color = colours[headingsIndex % colours.length];
    headings[1].style.color = colours[(headingsIndex + 1) % colours.length];

    // Move to next color for next click
    headingsIndex++;
});




document.getElementById("toggle").addEventListener("click", function() {
    let info = document.getElementById("info");

    if (info.style.display === "none") {
        info.style.display = "block"; // show it
    } else {
        info.style.display = "none";  // hide it
    }
});


document.getElementById("title-toggle").addEventListener("click", function() {
    let title = document.getElementById("title");

    if (title.textContent === "Hello Njabulo") {
        // Revert back
        title.textContent = "Hello Students!";
        title.style.fontSize = "16px"; // original font size
    } else {
        // Change text and font
        title.textContent = "Hello Njabulo";
        title.style.fontSize = "30px";
    }
})


document.getElementById("Background-change").addEventListener("click", function() {
    let body = document.querySelector("body");

    if (body.style.backgroundColor === "rgb(51, 51, 51)") { 
        // Revert back to original
        body.style.backgroundColor = "#f3f3f3"; 
    } else {
        // Change to dark
        body.style.backgroundColor = "rgb(51, 51, 51)"; 
    }
});



// Initial score
let score = 0;

// Select all answer buttons
let buttons = document.querySelectorAll(".answer");


buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let result = document.getElementById("result");

        if (button.textContent === "Paris") { 
            result.textContent = "Correct!";
            result.style.color = "green";
            score = 1;
        } else { 
            result.textContent = "Incorrect!";
            result.style.color = "red";
            score = -1;
        }

        document.getElementById("score").textContent = score;
    });
});

