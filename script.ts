let startTime: number = 0;
let elapsedTime: number = 0;
let timerInterval: number | null = null;

// Get elements (with type assertions)
const display = document.getElementById("display") as HTMLHeadingElement;
const lapsList = document.getElementById("laps") as HTMLUListElement;

const startBtn = document.getElementById("start") as HTMLButtonElement;
const stopBtn = document.getElementById("stop") as HTMLButtonElement;
const resetBtn = document.getElementById("reset") as HTMLButtonElement;
const lapBtn = document.getElementById("lap") as HTMLButtonElement;
const clearBtn = document.getElementById("clearLaps") as HTMLButtonElement;

// Format time
function formatTime(ms: number): string {
  let seconds = Math.floor(ms / 1000);
  let mins = Math.floor(seconds / 60);
  let hrs = Math.floor(mins / 60);

  seconds = seconds % 60;
  mins = mins % 60;

  return (
    String(hrs).padStart(2, "0") + ":" +
    String(mins).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
  );
}

// Start
startBtn.onclick = () => {
  if (timerInterval !== null) return;

  startTime = Date.now() - elapsedTime;

  timerInterval = window.setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 100);
};

// Stop
stopBtn.onclick = () => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
};

// Reset
resetBtn.onclick = () => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  elapsedTime = 0;
  display.textContent = "00:00:00";
};

// Lap
lapBtn.onclick = () => {
  const li = document.createElement("li");
  li.textContent = formatTime(elapsedTime);
  lapsList.appendChild(li);
};

// Clear Laps
clearBtn.onclick = () => {
  lapsList.innerHTML = "";
};