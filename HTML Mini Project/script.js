function getScore(inputs) {
  let total = 0;
  for (let i = 0; i < inputs.length; i++) {
    let val = inputs[i].value.trim().toUpperCase();
    if (val === 'W') continue;
    let run = parseInt(val);
    if (!isNaN(run)) total += run;
  }
  return total;
}

function calculateResult() {
  const inputs1 = document.querySelectorAll('#innings1 input');
  const inputs2 = document.querySelectorAll('#innings2 input');

  const score1 = getScore(inputs1);
  const score2 = getScore(inputs2);

  let result = `Team 1 Score: ${score1}<br>Team 2 Score: ${score2}<br>`;
  if (score1 > score2) result += "Team 1 Wins!";
  else if (score2 > score1) result += "Team 2 Wins!";
  else result += "It's a Tie!";
  
  document.getElementById("result").innerHTML = result;
}
