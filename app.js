let userScore = 0;
let comScore = 0;

const choiceBox = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#your-score");
const comScorePara = document.querySelector("#com-score");
const reset =document.querySelector("#reload");
choiceBox.forEach((box) =>{
    box.addEventListener( "click", () => {
        const userChoice = box.getAttribute("id");
        playGame(userChoice);
    })
})

const drawGame = () => {
    
    msg.innerText = "the game is draw" ;
     msg.style.backgroundColor = "#ffd166";
}
const showWIN = (userWin, userChoice, comChoice) => {
   if(userWin){
    msg.innerText =`You win!.Your ${userChoice} beats ${comChoice}`;
    msg.style.backgroundColor = "#2cff8f";
    userScore++;
    userScorePara.innerText = userScore;

   }
   else{
    msg.innerText =`You lost. ${comChoice} beats your ${userChoice}`;
     msg.style.backgroundColor = "#ff3b5c";
     comScore++;
    comScorePara.innerText = comScore;
   }
}

const genComChoice =() => {
    const options = ["rock","paper","scissor"];
    const randIds = Math.floor(Math.random()*3);
    return options[randIds];
}

const playGame = (userChoice) => {
      const comChoice = genComChoice();

      if(userChoice === comChoice){
       
        drawGame();
      }
      else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = comChoice === "paper"? false : true
        }
        else if(userChoice === "paper"){
            userWin = comChoice === "scissor"? false : true
        }
        else{
            userWin = comChoice === "rock"? false : true
        }
        showWIN(userWin, userChoice, comChoice);
      }
}
reset.addEventListener("click", () => {
    window.location.reload();
});

