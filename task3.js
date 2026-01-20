let count = 0;

const countDisplay = document.getElementById('count');
const incBtn = document.getElementById('inc');
const decBtn = document.getElementById('dec');
const resetBtn = document.getElementById('reset');

incBtn.addEventListener('click', () => {
  count++;
  countDisplay.innerText = count;
});

decBtn.addEventListener('click', () => {
  if (count > 0) {
    count--;
    countDisplay.innerText = count;
  }
});

resetBtn.addEventListener('click', () => {
  count = 0;
  countDisplay.innerText = count;
});
