const options = ["paper", "scissors", "rock" ];
//Scored for each 
let humanScore =  0;
let computerScore = 0;
let rounds = 0;
//Creating a random function to get the computers selection


function playGame(){
    for(rounds=0; rounds < 5; rounds++){

        function getComputerChoice() {
        const random = Math.floor(Math.random() * options.length);
        return options[random];
      }
      //Getting the human chouse to enter their input and converting it to lower case. 
      function getHumanChoice() {
        return window.prompt("please enter an inpuit: ").toLowerCase();
      }

      let computerSelection = getComputerChoice();
      let humanSelection = getHumanChoice();

      function playRound(computerSelection, humanSelection) {

        if (computerSelection === "paper" && humanSelection === "rock") {
          computerScore += 1;
          return "You Lose! Paper beats Rock!";
        } else if (computerSelection === "rock" && humanSelection === "paper") {
          humanScore += 1;
          return "You Win! Paper beats Rock!";
        } else if (computerSelection === "scissors" && humanSelection === "paper") {
          computerScore += 1;
          return "You Lose! Scissors beats Paper!";
        } else if (computerSelection === "paper" && humanSelection === "scissors") {
          humanScore += 1;
          return "You Win! Scissors beats Paper!";
        }else if (computerSelection === "rock" && humanSelection === "scissors") {
          computerScore += 1;
          return "You Lose! Rock beats Scissors!";
        }else if (computerSelection === "scissors" && humanSelection === "rock") {
          humanScore += 1;
          return "You Win! Rock beats Scissors!";
        }else return "Its a Tie!"

      };

  console.log(playRound(computerSelection, humanSelection));
  console.log("Player Score is: " + humanScore);
  console.log("Computer Score is: " + computerScore);

  } 
  
};


//Function with if and else statements for the different outcomes for RPS
playGame();

