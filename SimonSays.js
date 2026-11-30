let gameSeq = [];
let userSeq = [];

let level = 0;
let score = 0;
let gameStarted = false;

const statusHeading = document.querySelector('h3');
const levelDisplay = document.querySelector('#level')
const scoreDisplay = document.querySelector('#score')

const buttons = document.querySelectorAll('.box');

const colors = ['red', 'green', 'yellow', 'blue'];


function buttonFlash(button){
    button.classList.add('flash');
    setTimeout(function(){
        button.classList.remove('flash');
    },300);
}



function nextRound(){

    level++;
    levelDisplay.textContent = level;
    statusHeading.textContent = "match the sequence";

    userSeq = [];

    const randomIndex = Math.floor(Math.random()*4);
    const randomColor = colors[randomIndex];
    gameSeq.push(randomColor);

    const randomButton = document.getElementById(randomColor);
    
    buttonFlash(randomButton);
}

function startGame(){
    if(gameStarted == true){
        return;
    }

    gameStarted = true;
    level = 0;
    score = 0;
    

    levelDisplay.textContent = level;
    scoreDisplay.textContent = score;

    gameSeq = [];
    userSeq = [];


    nextRound();
}

document.addEventListener('keydown', startGame);


function handlePlayerClick(event){

    if(gameStarted == false){
        return;
    }


    const clickedButton = event.currentTarget;
    const clickedColor = clickedButton.id;

    userSeq.push(clickedColor);
    buttonFlash(clickedButton);


    const lastindex = userSeq.length - 1;


    if(userSeq[lastindex] !== gameSeq[lastindex]){
        gameOver();
        return;
    }

    if(userSeq.length === gameSeq.length){
        score = level;
        scoreDisplay.textContent = score;

        setTimeout(nextRound, 1500);
    }   
}

buttons.forEach((button)=>{
    button.addEventListener('click', handlePlayerClick);
});

function gameOver(){
    gameStarted = false;
    document.body.classList.add('overGame');
    setTimeout(function(){
        document.body.classList.remove('overGame');
    },250);
    statusHeading.textContent = 'game over...Try Again';
    scoreDisplay.textContent = score;

    level = 0;

    gameSeq = [];
    userSeq = [];
}