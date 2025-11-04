// draggable puzzle click and drag to align the images into one big image
// maybe click to rotate too 
// i may put one of the pieces preset on the template so its easier to solve, if i implement rotate
// that's it, no win check or anything, end of prototype


let newX = 0, newY = 0;
let startX = 0, startY = 0;
// which piece is being dragged currently
let activePiece = null;

// Select each piece 
const puzzlePiece1 = document.querySelector("#puzzle-piece-1");
const puzzlePiece2 = document.querySelector("#puzzle-piece-2");
const puzzlePiece3 = document.querySelector("#puzzle-piece-3");
const puzzlePiece4 = document.querySelector("#puzzle-piece-4");
const puzzlePiece5 = document.querySelector("#puzzle-piece-5");
const puzzlePiece6 = document.querySelector("#puzzle-piece-6");
const puzzlePiece7 = document.querySelector("#puzzle-piece-7");
const puzzlePiece8 = document.querySelector("#puzzle-piece-8");
const puzzlePiece9 = document.querySelector("#puzzle-piece-9");

// for dragging
puzzlePiece1.addEventListener("mousedown", mouseDown);
puzzlePiece2.addEventListener("mousedown", mouseDown);
puzzlePiece3.addEventListener("mousedown", mouseDown);
puzzlePiece4.addEventListener("mousedown", mouseDown);
puzzlePiece5.addEventListener("mousedown", mouseDown);
puzzlePiece6.addEventListener("mousedown", mouseDown);
puzzlePiece7.addEventListener("mousedown", mouseDown);
puzzlePiece8.addEventListener("mousedown", mouseDown);
puzzlePiece9.addEventListener("mousedown", mouseDown);

// when the page loads in the pieces load in on the left side
window.addEventListener("load", function() {
  puzzlePiece1.style.left = "20px";
  puzzlePiece1.style.top = "0px";

  puzzlePiece2.style.left = "170px";
  puzzlePiece2.style.top = "40px";

  puzzlePiece3.style.left = "80px";
  puzzlePiece3.style.top = "130px";

  puzzlePiece4.style.left = "130px";
  puzzlePiece4.style.top = "200px";

  puzzlePiece5.style.left = "30px";
  puzzlePiece5.style.top = "270px";

  puzzlePiece6.style.left = "150px";
  puzzlePiece6.style.top = "330px";

  puzzlePiece7.style.left = "50px";
  puzzlePiece7.style.top = "400px";

  puzzlePiece8.style.left = "160px";
  puzzlePiece8.style.top = "490px";

  puzzlePiece9.style.left = "40px";
  puzzlePiece9.style.top = "500px";
});

function mouseDown(e) {
  activePiece = e.target;
  startX = e.clientX;
  startY = e.clientY;
// mouse up: listens for when the user selects a piece
  document.addEventListener("mousemove", mouseMove);
  document.addEventListener("mouseup", mouseUp);
}


function mouseMove(e) {
// if no piece is being dragged then dont do anything
  if (!activePiece) return;

  newX = startX - e.clientX;
  newY = startY - e.clientY;

  startX = e.clientX;
  startY = e.clientY;

// placement of piece on mouse down 
  activePiece.style.top = (activePiece.offsetTop - newY) + "px";
  activePiece.style.left = (activePiece.offsetLeft - newX) + "px";

}

// stop dragging on mouse up, remove the event listener
function mouseUp(e){
    document.removeEventListener("mousemove", mouseMove)
    activePiece = null;
}

// click to rotate a piece (REMOVED ROTATION FUNCTION)
function rotatePiece() {
}

// now the problem is that it rotates every time its dragged because its a click
// i dont know how to fix it so maybe put something in the instructions about it
// maybe make it so its explicitly stated where each map piece goes on the template
// and the hints are about that
// so the player can move the pieces to a square and it doesnt matter if it moves while its being dragged
// once its in the right square they can click to rotate it properly
// or just get rid of rotate function
// because it might be confusing and its unintuitive
// Update i got rid of it
// so without the rotation it's way too easy 2 put the pieces together 
// and you can do it without reading the hints
// so i'm going to cut out the borders on the puzzle

