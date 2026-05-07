const clock = document.querySelector("h2#clock");
const dateEl = document.querySelector("#date");

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];

function getClock() {
  const date = new Date();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  clock.innerText = `${hours}:${minutes}:${seconds}`;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const weekDay = DAYS[date.getDay()];
  dateEl.innerText = `${year}년 ${month}월 ${day}일 ${weekDay}요일`;
}

getClock();
setInterval(getClock, 1000);