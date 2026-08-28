window.addEventListener('load', function() {
  const name = prompt('Please enter your name:');
  if (name) {
    alert('Welcome ' + name + '!');
  } else {
    alert('Welcome Guest!');
  }
});

function displayDate() {
  const dateEl = document.getElementById('currentDate');
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString(undefined, options);
}
displayDate();

function updateClock() {
  const clockEl = document.getElementById('liveClock');
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function() {
  document.body.classList.toggle('dark-theme');
  if (document.body.classList.contains('dark-theme')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('fullname').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (name === '' || email === '' || message === '') {
    alert('Please fill in your name, email, and message before sending.');
    return;
  }
  alert('Thanks, ' + name + '! Your message has been sent.');
  contactForm.reset();
});

let clickCount = 0;
const counterBtn = document.getElementById('counterBtn');
const counterDisplay = document.getElementById('counterDisplay');
counterBtn.addEventListener('click', function() {
  clickCount++;
  const label = clickCount === 1 ? 'time' : 'times';
  counterDisplay.textContent = 'Button clicked ' + clickCount + ' ' + label;
});