const STORAGE_KEY = "pomodoroMinutes";

const settingForm = document.querySelector(".setting-form");
const minutesInput = document.querySelector("#timer-minutes");

const savedMinutes = localStorage.getItem(STORAGE_KEY);
if (savedMinutes !== null) {
  minutesInput.value = savedMinutes;
}

settingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const minutes = Number(minutesInput.value);

  if (minutesInput.value === "" || minutes < 1 || minutes > 60) {
    alert("타이머 시간은 1분 이상 60분 이하로 입력해주세요.");
    return;
  }

  localStorage.setItem(STORAGE_KEY, minutes);
  window.location.href = "index.html";
});
