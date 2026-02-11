const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const messageDiv = document.getElementById("message");
const mainContent = document.getElementById("mainContent");
const celebration = document.getElementById("celebration");
const restartBtn = document.getElementById("restartBtn");

// Different messages for when she tries to click No
const noMessages = [
  "Are you sure? 🥺",
  "Think again, beautiful... 💔",
  "Please reconsider 😢",
  "Give me a chance to love you 💕",
  "Your heart says yes ❤️",
  "We'd be absolutely perfect together 😭",
  "Is this really what you want? 😢",
  "You know I make you smile 🥺",
  "Remember everything we've shared? 💭",
  "I promise to love you endlessly 😊",
  "Just one more chance? 🙏",
  "You're breaking my heart here 💔",
  "Come on... don't do this 😭",
  "Say yes and make me the luckiest! 🎉",
  "I believe in us 💕",
  "You're my happy place ❤️",
  "Final answer? Think about it... 🥺",
  "I will never give up on you 💪",
  "You know you want to 😊",
  "Ek baar aur soch loooo 🥺",
  "Sach batao, dil mein toh ‘haan’ hi hai na? ❤️",
  "‘no’ bilkul suit nahi karta tumko. 🥹",
  "Bas ek chhoti si haan. ✨",
  "Chalo na, ek chhota sa ‘yes’ ki toh baat hai. 🌸",
  "Date pe chalein?. 🍫🤍",
  "Tumhari ek haan bass. 😌",
  "Aaj nahi toh phir kab ‘haan’ bologi? 😉",
  "Dil se puchho, answer ‘yes’ hi aayega: . 🥰",
  "Mera favourite notification: ‘Rupa said YES’. 📲💘",
  "Last try: meri Valentine banogi? 🤍",
];

let noClickCount = 0;
let lastMessageIndex = -1;

// Yes button click handler
yesBtn.addEventListener("click", function () {
  mainContent.style.display = "none";
  celebration.style.display = "block";
  playConfetti();
});

// No button hover handler - moves on hover and shows message
noBtn.addEventListener("mouseover", function () {
  noClickCount++;
  evadeButton();
  showMessage();
});

// Make the No button run away
function evadeButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  noBtn.style.transition = "all 0.3s ease";
}

// Show random discouraging message
function showMessage() {
  let randomIndex = Math.floor(Math.random() * noMessages.length);
  // Ensure we don't show the same message twice in a row
  while (randomIndex === lastMessageIndex) {
    randomIndex = Math.floor(Math.random() * noMessages.length);
  }
  lastMessageIndex = randomIndex;
  const randomMsg = noMessages[randomIndex];
  messageDiv.textContent = randomMsg;
  messageDiv.style.animation = "none";
  setTimeout(() => {
    messageDiv.style.animation = "slideIn 0.6s ease-out";
  }, 10);
}

// Restart button handler
restartBtn.addEventListener("click", function () {
  // Reset everything
  noClickCount = 0;
  messageDiv.textContent = "";
  noBtn.style.position = "relative";
  noBtn.style.left = "auto";
  noBtn.style.top = "auto";

  mainContent.style.display = "block";
  celebration.style.display = "none";
});

// Simple confetti/celebration effect
function playConfetti() {
  // You can enhance this with a confetti library if needed
  // For now, we'll just use the CSS animations
  console.log("Celebration started! 🎉");
}

// Optional: Add keyboard support
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    yesBtn.click();
  }
});
