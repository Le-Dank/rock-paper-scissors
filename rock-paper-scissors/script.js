let playerSelection = null; 
let computerScore = 0;
let humanScore = 0;
let isGameOver = false;

function playGame(){


    const choice = ['rock', 'paper', 'scissors']; 

    function computerChoice(){
        const random = Math.floor(Math.random() * choice.length);
        return choice[random];
    }

    function scoreTotals(){
        document.getElementById('score').innerText = `You: ${humanScore} | Computer: ${computerScore}`;
    }

    function finalScore(){
        if(computerScore === 5){
            document.getElementById('finalScore').innerText = `Game Over! Computer Wins!`
            isGameOver = true;
        }else if(humanScore === 5){
            document.getElementById('finalScore').innerText = 'Game Over! Player Wins!'
            console.log('Game over Player Wins!')
        }
    }



    function playerChoice(){

        const rock = document.getElementById('rock').addEventListener('click', rockFunction);
            function rockFunction(){
                playerSelection = 'rock';
                console.log(playerSelection);
                playRound();
            }
        const paper = document.getElementById("paper").addEventListener('click', paperFunction);
            function paperFunction(){
                playerSelection = 'paper';
                console.log('paper'); 
                playRound();
            }
        const scissors = document.getElementById('scissors').addEventListener('click', scissorsFunction);
            function scissorsFunction(){
                playerSelection = 'scissors'; 
                console.log('scissors'); 
                playRound();
            }
    
    }


    function playRound(){
            
            const finalComputerChoice = computerChoice();
            console.log(finalComputerChoice) 
            if (playerSelection === "paper" && finalComputerChoice === "rock") {
                humanScore += 1;
                console.log("You win!! Paper beats Rock!");
            } else if (finalComputerChoice === "rock" && playerSelection === "paper") {
                humanScore += 1;
                console.log('You Win! Paper beats Rock!');
            } else if (finalComputerChoice === "scissors" && playerSelection === "paper") {
            computerScore += 1;
            console.log('You lose! Scissors beats Paper');
            } else if (finalComputerChoice === "paper" && playerSelection === "scissors") {
                humanScore += 1;
                console.log("You Win! Scissors beats Paper!");
            }else if (finalComputerChoice === "rock" && playerSelection === "scissors") {
                computerScore += 1;
                console.log("You Lose! Rock beats Scissors!");
            }else if (finalComputerChoice === "scissors" && playerSelection === "rock") {
            humanScore += 1;
            console.log('You Win! Rock beats Scissors!');
            }else return console.log("Its a Tie!");

            scoreTotals();
            finalScore();
            
        }
        playerChoice();
    }



playGame();
