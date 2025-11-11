// Countdown Timer Script

document.addEventListener("DOMContentLoaded", () => {
  const timerElement = document.getElementById("countdown-timer");

  // Set offer duration (e.g., 2 hours from now)
  const offerDuration = 2 * 60 * 60 * 1000; // 2 hours in ms
  const endTime = Date.now() + offerDuration;

  function updateTimer() {
    const now = Date.now();
    const remaining = endTime - now;

    if (remaining <= 0) {
      timerElement.textContent = "00:00:00";
      clearInterval(timerInterval);
      return;
    }

    const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((remaining / (1000 * 60)) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    timerElement.textContent = 
      `${String(hours).padStart(2, "0")}:` +
      `${String(minutes).padStart(2, "0")}:` +
      `${String(seconds).padStart(2, "0")}`;
  }

  updateTimer(); // initial call
  const timerInterval = setInterval(updateTimer, 1000);
});
