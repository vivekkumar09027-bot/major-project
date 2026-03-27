
// Reminder Feature Added
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

function playSound() {
  let audio = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
  audio.play();
}

function showReminder(title, message) {
  if (Notification.permission === "granted") {
    new Notification(title, { body: message });
    playSound();
  }
}

function setReminder(minutes = 1) {
  setTimeout(() => {
    showReminder("Study Time 📚", "Start your study now!");
  }, minutes * 60000);
}
