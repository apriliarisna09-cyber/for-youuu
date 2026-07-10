// Array of greetings
const greetings = [
  "Happy Weekend!",
  "Enjoy Your Weekend!",
  "Have an Amazing Weekend!",
  "Weekend Time!",
  "Best Weekend Ever!",
  "Relax & Unwind!"
];

const emojis = ["🎉", "🎊", "🌟", "✨", "🎈", "🏖️", "🎨", "🎭", "🌈", "🎪"];

const messages = [
  "Enjoy your wonderful weekend!",
  "Time to relax and recharge!",
  "Make the most of your weekend!",
  "Have a fantastic time!",
  "Take a break and enjoy life!",
  "Create wonderful memories!",
  "It's time to unwind!",
  "Spend quality time with loved ones!",
  "Rest well and have fun!",
  "Celebrate this beautiful weekend!"
];

// Function to get day information
function getDayInfo() {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = days[now.getDay()];
  const date = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `${dayName}, ${date}`;
}

// Function to get time-based greeting
function getTimeBasedGreeting() {
  const hour = new Date().getHours();
  let timeGreeting = "";

  if (hour < 12) {
    timeGreeting = "Good morning,";
  } else if (hour < 18) {
    timeGreeting = "Good afternoon,";
  } else {
    timeGreeting = "Good evening,";
  }

  return timeGreeting;
}

// Function to generate random greeting
function generateGreeting() {
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  const message = messages[Math.floor(Math.random() * messages.length)];

  const greetingEl = document.getElementById('greeting');
  const emojiEl = document.getElementById('emoji');
  const messageEl = document.getElementById('message');

  // Remove animations temporarily
  greetingEl.style.animation = 'none';
  emojiEl.style.animation = 'none';
  messageEl.style.animation = 'none';

  setTimeout(() => {
    greetingEl.textContent = greeting;
    emojiEl.textContent = emoji;
    messageEl.textContent = message;

    // Re-apply animations
    greetingEl.style.animation = 'bounce 1.5s infinite';
    emojiEl.style.animation = 'spin 3s infinite linear';
    messageEl.style.animation = 'fadeIn 1s ease-in';
  }, 100);
}

// Function to update day information
function updateDayInfo() {
  const dayInfoEl = document.getElementById('dayInfo');
  dayInfoEl.textContent = getDayInfo();
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function () {
  updateDayInfo();
  generateGreeting();

  // Update every hour (optional)
  setInterval(updateDayInfo, 3600000);
});