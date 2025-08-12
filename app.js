let timerDuration = 25 * 60; // 25 minutes
let breakDuration = 5 * 60;  // 5 minutes
let timeLeft = timerDuration;
let isBreak = false;
let timerInterval = null;

const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('start');
const resetButton = document.getElementById('reset');
const dingSound = document.getElementById('ding-sound');

function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
  if (timerInterval) return; // already running
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      isBreak = !isBreak;
      timeLeft = isBreak ? breakDuration : timerDuration;

      // Play sound first
      dingSound.play();

      // Wait a moment, then show notification
      setTimeout(() => {
        if (Notification.permission === "granted") {
          new Notification(isBreak ? "Break Time!" : "Work Time!", {
            body: isBreak ? "Take a 1 minute break." : "Focus for 1 minute!",
            icon: "https://cdn-icons-png.flaticon.com/512/1086/1086933.png"
          });
        }
      }, 500);


      updateTimerDisplay();
      startButton.textContent = "Pause"; // Keep it running
      startTimer(); // Immediately start next phase

    }
  }, 1000);
  startButton.textContent = "Pause";
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  startButton.textContent = "Start";
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isBreak = false;
  timeLeft = timerDuration;
  updateTimerDisplay();
  startButton.textContent = "Start";
}

startButton.addEventListener('click', () => {
  if (timerInterval) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetButton.addEventListener('click', resetTimer);

updateTimerDisplay();

document.addEventListener('DOMContentLoaded', () => {
  if ("Notification" in window) {
    if (Notification.permission !== "granted" && Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  }
});

function getTimeHexColor() {
  const now = new Date();
  const h = now.getHours().toString(16).padStart(2, '0');
  const m = now.getMinutes().toString(16).padStart(2, '0');
  const s = now.getSeconds().toString(16).padStart(2, '0');
  return `#${h}${m}${s}`;
}

function updateBorderColor() {
  timerDisplay.style.borderColor = getTimeHexColor();
}

setInterval(updateBorderColor, 1000);
updateBorderColor();
