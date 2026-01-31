let userScore = 0;
let computerScore = 0;

message = document.querySelector("#result-message")
userScoreborad = document.querySelector("#user-choice");
compScoreboard = document.querySelector("#computer-choice");

choices = document.querySelectorAll(".choice");
const computerChoice = () => {
    const choiceArray = ["rock", "paper", "scissor"];
    const randomIndex = Math.floor(Math.random() * 3);
    console.log(randomIndex);
    
    return choiceArray[randomIndex];
}

const draw = () => {
    message.innerText = "Draw!, play again";
    message.style.backgroundColor= "";
    console.log("Draw!,play again");
}
const win = () => {
    userScore++;
        userScoreborad.innerText = userScore;
    message.innerText = "You Win!"
    message.style.backgroundColor = "green";
    console.log("you win!");
}
const lose = () => {
     computerScore++;
        compScoreboard.innerText = computerScore;
    message.innerText = "You Lose!"
    message.style.backgroundColor = "red";
    console.log("you lose!");
}
const playGame = (userChoice) => {
    console.log("user choice:", userChoice);
    // genrate computer choice
    const compChoice = computerChoice();
    console.log("computer choice:", compChoice);
    if (userChoice === compChoice) {
        draw();
    }
    else if ((userChoice === "rock" && compChoice === "scissor") || (userChoice === "paper" && compChoice === "rock") || (userChoice === "scissor" && compChoice === "paper")) {
        win();
        

    }
    else {
        lose();   
    }
}

choices.forEach((choice) => {

    choice.addEventListener("click", () => {
        const userChoice = choice.id;
        // console.log("choice clicked:", userChoice);
        playGame(userChoice);
    });

});