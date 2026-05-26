const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = Array(9).fill(null);
let turn = 'X';
let active = true;
let scores = { X: 0, O: 0, D: 0 };

const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');

function checkWin() {
  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function handleClick(e) {
  const i = +e.target.dataset.i;
  if (!active || board[i]) return;

  board[i] = turn;
  e.target.textContent = turn;
  e.target.classList.add(turn.toLowerCase());

  const w = checkWin();
  if (w) {
    w.forEach(idx => cells[idx].classList.add('win'));
    status.textContent = `${turn} wins! 🎉`;
    scores[turn]++;
    document.getElementById('score' + turn).textContent = scores[turn];
    active = false;
  } else if (board.every(Boolean)) {
    status.textContent = "It's a draw!";
    scores.D++;
    document.getElementById('scoreDraw').textContent = scores.D;
    active = false;
  } else {
    turn = turn === 'X' ? 'O' : 'X';
    status.textContent = `${turn}'s turn`;
  }
}

function reset() {
  board = Array(9).fill(null);
  turn = 'X';
  active = true;
  status.textContent = "X's turn";
  cells.forEach(c => { c.textContent = ''; c.className = 'cell'; });
}

cells.forEach(c => c.addEventListener('click', handleClick));
document.getElementById('resetBtn').addEventListener('click', reset);

document.getElementById('resetBtn').addEventListener('click', function() {
  board = Array(9).fill(null);
  turn = 'X';
  active = true;
  status.textContent = "X's turn";
  cells.forEach(c => { c.textContent = ''; c.className = 'cell'; });
});