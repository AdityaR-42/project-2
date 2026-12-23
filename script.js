
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let win = document.querySelector(".win");
let winner = document.querySelector(".winner");
let winmsg = document.querySelector(".winmsg");
let newgame = document.querySelector(".newgame");
let yes = document.querySelector(".yes");
let no = document.querySelector(".no");
let gameOver = false;
let gotWinner = false;

let turnX = true; //turn of playerX

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box was clicked");
        if(turnX) {
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        count++;
        checkWinner();
        if(count === 9 && gotWinner !== true) {
                winner.innerText = "Draw!";
                winmsg.innerText = "Begin the battle again!"
                win.style.visibility = "visible";
                gameOver = true;
                return;
        }

    });

    
});

reset.addEventListener("click", () => {
    yes.style.visibility = "visible";
    no.style.visibility = "visible";

})

 yes.addEventListener("click", () => {
    boxes.forEach((box) => {
      box.innerText = "";
       box.disabled = false;
       })

      gameOver = false;
       turnX = true;
       count = 0;
        yes.style.visibility = "hidden";
        no.style.visibility = "hidden";
})

no.addEventListener("click", () => {
        yes.style.visibility = "hidden";
        no.style.visibility = "hidden";
})


const checkWinner = () => {
    if(gameOver === true) {
        return;
    }

    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;


        if(pos1Val != "" && pos2Val != "" && pos3Val != "" &&  pos1Val === pos2Val && pos2Val === pos3Val) {

                winmsg.innerText = pos1Val + " has won the game. Congrats!"
                win.style.visibility = "visible";  
                gameOver = true;
                gotWinner = true;
                return;  
        }
    }
}


newgame.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    })
     winner.innerText = "WINNER !";
     win.style.visibility = "hidden";
     turnX = true;
     gameOver = false;
     gotWinner = false;
     count = 0;
})

