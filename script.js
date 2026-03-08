function rollDice() {
  let player1 = Math.floor(Math.random() * 6) + 1;
  let player2 = Math.floor(Math.random() * 6) + 1;

  document.getElementById("dice1").src =
    `https://upload.wikimedia.org/wikipedia/commons/${player1}/${player1 === 6 ? "Dice-6-a.svg" : "Dice-" + player1 + "-b.svg"}`;

  document.getElementById("dice2").src =
    `https://upload.wikimedia.org/wikipedia/commons/${player2}/${player2 === 6 ? "Dice-6-a.svg" : "Dice-" + player2 + "-b.svg"}`;

  document.getElementById("score1").innerText = "Score: " + player1;
  document.getElementById("score2").innerText = "Score: " + player2;

  if (player1 > player2) {
    document.getElementById("result").innerText = "🏆 Player 1 Wins!";
  } else if (player2 > player1) {
    document.getElementById("result").innerText = "🏆 Player 2 Wins!";
  } else {
    document.getElementById("result").innerText = "🤝 It's a Draw!";
  }
}

function resetGame() {
  document.getElementById("score1").innerText = "Score: 0";
  document.getElementById("score2").innerText = "Score: 0";
  document.getElementById("result").innerText = "Click Roll Dice!";
}