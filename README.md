# for-youuu
js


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

return ${dayName}, ${date};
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
messageEl.textContent = ${message};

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
document.addEventListener('DOMContentLoaded', function() {
updateDayInfo();
generateGreeting();

// Update every hour (optional)
setInterval(updateDayInfo, 3600000); // Update every 1 hour
});

// Initial greeting
generateGreeting();




html


<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Happy Weekend Greeting for Dilan</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
<div class="card">
<div class="name">Hi, Dilan! 👋</div>
<div class="greeting" id="greeting">Happy Weekend!</div>
<div class="emoji" id="emoji">🎉</div>
<div class="message" id="message">Enjoy your wonderful weekend!</div>
<div class="day-info" id="dayInfo"></div>
<button class="btn" onclick="generateGreeting()">Generate New Greeting</button>
</div>
</div>

<script src="script.js"></script>
</body>
</html>


css


• {
margin: 0;
padding: 0;
box-sizing: border-box;
}

body {
display: flex;
justify-content: center;
align-items: center;
min-height: 100vh;
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
padding: 20px;
}

.container {
width: 100%;
max-width: 500px;
}

.card {
background: white;
padding: 50px 30px;
border-radius: 20px;
box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
text-align: center;
animation: slideIn 0.6s ease-out;
}

.name {
font-size: 24px;
color: #764ba2;
font-weight: bold;
margin-bottom: 15px;
animation: fadeIn 0.8s ease-in;
}

.greeting {
font-size: 48px;
color: #667eea;
font-weight: bold;
margin-bottom: 20px;
animation: bounce 1.5s infinite;
letter-spacing: 2px;
}

.emoji {
font-size: 120px;
margin: 30px 0;
animation: spin 3s infinite linear;
display: inline-block;
}

.message {
font-size: 20px;
color: #555;
margin-bottom: 15px;
line-height: 1.6;
animation: fadeIn 1s ease-in;
}

.day-info {
font-size: 14px;
color: #999;
margin-bottom: 30px;
font-style: italic;
}

.btn {
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
color: white;
border: none;
padding: 12px 30px;
border-radius: 25px;
font-size: 16px;
cursor: pointer;
transition: all 0.3s ease;
box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
font-weight: bold;
}

.btn:hover {
transform: translateY(-2px);
box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
}

.btn:active {
transform: translateY(0);
}

/* Animations */
@keyframes bounce {
0%, 100% {
transform: translateY(0);
}
50% {
transform: translateY(-20px);
}
}

@keyframes spin {
0% {
transform: rotate(0deg);
}
100% {
transform: rotate(360deg);
}
}

@keyframes slideIn {
from {
opacity: 0;
transform: translateY(30px);
}
to {
opacity: 1;
transform: translateY(0);
}
}

@keyframes fadeIn {
from {
opacity: 0;
}
to {
opacity: 1;
}
}

/* Responsive */
@media (max-width: 600px) {
.card {
padding: 30px 20px;
}

.name {
font-size: 20px;
}

.greeting {
font-size: 36px;
}

.emoji {
font-size: 80px;
}

.message {
font-size: 16px;
}
}
