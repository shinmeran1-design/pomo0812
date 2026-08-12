const STORAGE_KEY = "pomodoroMinutes";
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const minutesInput = document.getElementById("timer-minutes");
const confirmBtn = document.querySelector(".btn-confirm");

function isValidMinutes(value) {
  const trimmed = value.trim();
  if (trimmed === "") return false;

  const num = Number(trimmed);
  return Number.isFinite(num) && num >= MIN_MINUTES && num <= MAX_MINUTES;
}

function updateConfirmState() {
  confirmBtn.disabled = !isValidMinutes(minutesInput.value);
}

function saveSetting() {
  if (!isValidMinutes(minutesInput.value)) return;

  localStorage.setItem(STORAGE_KEY, String(Number(minutesInput.value)));
  window.location.href = "index.html";
}

const savedMinutes = localStorage.getItem(STORAGE_KEY);
if (savedMinutes !== null) {
  minutesInput.value = savedMinutes;
}

updateConfirmState();
minutesInput.addEventListener("input", updateConfirmState);
confirmBtn.addEventListener("click", saveSetting);
