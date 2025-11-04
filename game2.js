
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


