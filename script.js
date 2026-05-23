const startBtn = document.getElementById("startBtn");
const rewardBtn = document.getElementById("rewardBtn");

const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");
const slide4 = document.getElementById("slide4");

const puzzleContainer = document.querySelector(".puzzle-container");



// START BUTTON

startBtn.addEventListener("click", () => {

    slide1.style.display = "none";

    slide2.style.display = "flex";

});




// REWARD BUTTON

rewardBtn.addEventListener("click", () => {

    slide3.style.display = "none";

    slide4.style.display = "flex";

});





// PUZZLE SYSTEM

const pieces = Array.from(document.querySelectorAll(".piece"));


// Store correct order

const correctOrder = [...pieces].map(piece => piece.className);


// Shuffle

pieces.sort(() => Math.random() - 0.5);

pieces.forEach(piece => {
    puzzleContainer.appendChild(piece);
});



let firstPiece = null;



pieces.forEach(piece => {

    piece.addEventListener("click", () => {

        // First click

        if(firstPiece === null){

            firstPiece = piece;

            piece.style.opacity = "0.5";

        }

        // Second click

        else{

            const temp = document.createElement("div");

            puzzleContainer.replaceChild(temp, firstPiece);

            puzzleContainer.replaceChild(firstPiece, piece);

            puzzleContainer.replaceChild(piece, temp);


            firstPiece.style.opacity = "1";

            firstPiece = null;


            checkWin();

        }

    });

});




// CHECK WIN

function checkWin(){

    const currentPieces = Array.from(document.querySelectorAll(".piece"));

    const currentOrder = currentPieces.map(piece => piece.className);


    let solved = true;


    for(let i = 0; i < correctOrder.length; i++){

        if(correctOrder[i] !== currentOrder[i]){

            solved = false;
            break;

        }

    }


    if(solved){

        setTimeout(() => {

            slide2.style.display = "none";

            slide3.style.display = "flex";

        }, 500);

    }

}