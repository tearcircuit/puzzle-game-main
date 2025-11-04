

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

