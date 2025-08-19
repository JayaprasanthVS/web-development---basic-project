let countdown;

function startTimer() {
  clearInterval(countdown);

  const inputDate = document.getElementById("datetime").value;
  const target = new Date(inputDate).getTime();

  if (!inputDate) {
    alert("Please select a date and time!");
    return;
  }

  countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = target - now;

    if (distance <= 0) {
      clearInterval(countdown);

      // Show "Time's Up!" with animation
      const timerEl = document.getElementById("timer");
      timerEl.innerHTML = "⏰ Time’s Up!";
      timerEl.classList.add("blink");

      // Play sound
      document.getElementById("alarmSound").play();

      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML = 
      `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
  }, 1000);
}
