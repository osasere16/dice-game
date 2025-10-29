"use strict";

// Variable declearation
const players = document.querySelectorAll(".player");
const playerHeldScore = document.querySelectorAll(".player__held-score");
const playerCurrentScore = document.querySelectorAll(".player__current-score");
const btnNew = document.querySelector(".btn--new");
const rollDice = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");
const diceCube = document.querySelector("img");
const winner = document.querySelector(".winner");
const finalResult = document.querySelector(".final-result");
const exitBtn = document.querySelector(".exit");
const heldScore = [0, 0];
let activePlayer;
let currentScore = 0;

// functions
const getActivePlayer = () => {
  players.forEach((player) => {
    if (player.classList.contains("active")) {
      activePlayer = player;
    }
  });
};

const switchActivePlayer = () => {
  players.forEach((player) => {
    player.classList.toggle("active");
  });
};

const winnerFunc = () => {
  playerHeldScore.forEach((score) => {
    if (score.innerText > 10) {
      const winningPlayer = score.previousElementSibling.innerText;
      finalResult.classList.remove("hidden");
      winningPlayer.slice(-1) == "1"
        ? (winner.innerText = "One")
        : (winner.innerText = "Two");
    }
  });
};

const reset = () => {
  for (let i = 0; i < 2; i++) {
    playerCurrentScore[i].innerText = 0;
    playerHeldScore[i].innerText = 0;
  }
  diceCube.src = `assets/images/dice-1.svg`;
};

// EVENT LISTENERS
rollDice.addEventListener("click", () => {
  const diceRoll = Math.trunc(Math.random() * 6 + 1);
  diceCube.src = `assets/images/dice-${diceRoll}.svg`;

  getActivePlayer();

  if (diceRoll > 1) {
    currentScore += diceRoll;
    activePlayer.querySelector(".player__current-score").innerText =
      currentScore;
  } else if (diceRoll == 1) {
    activePlayer.querySelector(".player__current-score").innerText = 0;
    currentScore = 0;
    switchActivePlayer();
  }
});

btnHold.addEventListener("click", () => {
  currentScore = 0;
  getActivePlayer();
  if (activePlayer.classList.contains("one")) {
    heldScore[0] += Number(
      activePlayer.querySelector(".player__current-score").innerText
    );
    activePlayer.querySelector(".player__held-score").innerText = heldScore[0];
  } else if (activePlayer.classList.contains("two")) {
    heldScore[1] += Number(
      activePlayer.querySelector(".player__current-score").innerText
    );
    activePlayer.querySelector(".player__held-score").innerText = heldScore[1];
  }
  console.log(heldScore);
  activePlayer.querySelector(".player__current-score").innerText = 0; // working
  switchActivePlayer();
  winnerFunc();
});

btnNew.addEventListener("click", () => {
  reset();
});

exitBtn.addEventListener("click", () => {
  finalResult.classList.add("hidden");
  reset();
});
