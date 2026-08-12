const timeDisplay = document.querySelector(".time");

const STORAGE_KEY = "pomodoroMinutes";
const DEFAULT_MINUTES = 25;

function getSavedMinutes() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  return saved > 0 ? saved : DEFAULT_MINUTES;
}

let remainingSeconds = getSavedMinutes() * 60;
let timerId = null;

function updateDisplay() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  timeDisplay.textContent = `${mm}:${ss}`;
}

updateDisplay();

function startTimer() {
  if (timerId !== null) {
    return;
  }

  timerId = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;
      return;
    }
    remainingSeconds--;
    updateDisplay();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;
  remainingSeconds = getSavedMinutes() * 60;
  updateDisplay();
}
