let hourS = document.querySelector(".hours");
let minuteS = document.querySelector(".minutes");
let secondS = document.querySelector(".seconds");

function timeCount() {
  let exactDate = Date.now();
  let allSeconds = Math.floor(exactDate / 1000);
  let allMinutes = Math.floor(allSeconds / 60);
  let allHours = Math.floor(allMinutes / 60);

  let secondsR = (allSeconds % 60) * 6;
  let minutesR = ((allMinutes % 60) + (allSeconds % 60) / 60) * 6;
  let hoursR = ((allHours % 12) + 3 + (allMinutes % 60) / 60 + (allMinutes % 60) / 3600) * 30;

  hourS.style.transform = `rotateZ(${hoursR.toFixed(1)}deg)`;
  minuteS.style.transform = `rotateZ(${minutesR.toFixed(1)}deg)`;
  secondS.style.transform = `rotateZ(${secondsR.toFixed(1)}deg)`;
}

let timeDuration = setInterval(timeCount, 1000);
