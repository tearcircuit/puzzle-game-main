// this is mainly for dialogue and animation stuff, the game goes in puzzle.js

// click then the start button does some animation?



// DOM manipulation hides and shows the next line of text when you click on the text box
// currentIndex keeps track of which line of text is currently visible.
// reformat


// intro 

document.addEventListener("DOMContentLoaded", function() {
  const textBox = document.getElementById("main-text-box"); 
  const lines = textBox.querySelectorAll(".text-zero");
  let currentIndex = 0;

  textBox.addEventListener("click", function() {
    // hide the current visible line
    lines[currentIndex].classList.add("hidden");

    // adding 1 to the variable so it goes to the next line
    currentIndex += 1;

    // make sure u dont go past the last line
    if (currentIndex < lines.length) {
      lines[currentIndex].classList.remove("hidden");
    } else {
        nextScene();
    }
  });
  
  function nextScene() {
   window.location.href = "middle.html";
  }
});


// second middle
document.addEventListener("DOMContentLoaded", function() {
  const textBox = document.getElementById("main-text-box"); 
  const lines = document.querySelectorAll(".text-one");
  const sprites = document.querySelectorAll(".guy-sprite1");
  let currentIndex = 0;

  textBox.addEventListener("click", function() {

    if (lines[currentIndex]) {
      lines[currentIndex].classList.add("hidden");
    }
    if (sprites[currentIndex]) {
      sprites[currentIndex].classList.add("hidden");
    }

    currentIndex += 1;

    if (currentIndex < lines.length) {
      lines[currentIndex].classList.remove("hidden");

      if (sprites[currentIndex]) {
        sprites[currentIndex].classList.remove("hidden");
      }
    } else {
      nextScene();
    }
  });

  function nextScene() {
    window.location.href = "lookatmap.html";
  }
});


// lookatmap

document.addEventListener("DOMContentLoaded", function() {
  const textBox = document.getElementById("main-text-box"); 
  const lines = textBox.querySelectorAll(".text-two");
  let currentIndex = 0;

  textBox.addEventListener("click", function() {
    lines[currentIndex].classList.add("hidden");

    currentIndex += 1;

    if (currentIndex < lines.length) {
      lines[currentIndex].classList.remove("hidden");
    } else {
        nextScene();
    }
  });
  
  function nextScene() {
   window.location.href = "puzzle.html";
  }
});


// puzzle text only 
document.addEventListener("DOMContentLoaded", function() {
  const textBox = document.getElementById("mini-text-box"); 
  const lines = textBox.querySelectorAll(".puzzle-intro");
  let currentIndex = 0;

  textBox.addEventListener("click", function() {
    lines[currentIndex].classList.add("hidden");

    currentIndex += 1;

    if (currentIndex < lines.length) {
      lines[currentIndex].classList.remove("hidden");
    } 
  });
 
});


// for image changes 
