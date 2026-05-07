const startBtn = document.getElementById("startBtn");

const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const randomNumberText = document.getElementById("randomNumber");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");

const finalScore = document.getElementById("finalScore");

const buttonsContainer = document.getElementById("buttonsContainer");

const bgMusic = document.getElementById("bgMusic");

const rainContainer = document.querySelector(".rain-container");

let randomNumber = 0;
let score = 0;
let timeLeft = 60;

let gameInterval;
let timerInterval;


/* CREATION DES BOUTONS */

for(let i = 1; i <= 10; i++){

    const btn = document.createElement("button");

    btn.innerText = i;

    btn.classList.add("number-btn");

    btn.addEventListener("click", () => {

        if(i === randomNumber){

            score++;

            scoreText.innerText = score;
        }
    });

    buttonsContainer.appendChild(btn);
}


/* NOMBRE ALEATOIRE */

function generateRandomNumber(){

    randomNumber = Math.floor(Math.random() * 10) + 1;

    randomNumberText.innerText = randomNumber;
}


/* PLUIE ETOILES + FLEURS */

function createRain(){

    const item = document.createElement("div");


    const isStar = Math.random() > 0.5;

    item.classList.add(isStar ? "star" : "flower");

    item.innerText = isStar ? "⭐" : "🌸";

    item.style.left = Math.random() * 100 + "vw";

    item.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    item.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    rainContainer.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 7000);
}

setInterval(createRain, 300);


/* DEMARRER */

startBtn.addEventListener("click", () => {

    homeScreen.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    bgMusic.play();

    generateRandomNumber();

    gameInterval = setInterval(() => {

        generateRandomNumber();

    }, 500);


    timerInterval = setInterval(() => {

        timeLeft--;

        timerText.innerText = timeLeft;

        if(timeLeft <= 0){

            clearInterval(gameInterval);

            clearInterval(timerInterval);

            gameScreen.classList.add("hidden");

            endScreen.classList.remove("hidden");

            finalScore.innerText = score;

            bgMusic.pause();
        }

    },1000);

});