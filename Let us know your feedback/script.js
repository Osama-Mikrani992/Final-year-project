const emojis = document.querySelectorAll('.emoji');
const submitBtn = document.getElementById('submit-btn');
const clearBtn = document.getElementById('clear-btn');
const form = document.getElementById('feedback-form');
const thankyou = document.getElementById('thankyou');
const thanksEmoji = document.getElementById('thanks-emoji');
const resetBtn = document.getElementById('reset-btn');
const comments = document.getElementById('comments');
let selected = null;

emojis.forEach(btn => {
  btn.addEventListener('click', () => selectEmoji(btn));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectEmoji(btn); }
  });
});

function selectEmoji(btn){
  emojis.forEach(b => { b.setAttribute('aria-checked','false'); b.classList.remove('active'); });
  btn.setAttribute('aria-checked','true');
  btn.classList.add('active');
  selected = btn.dataset.value;
  submitBtn.disabled = false;
}

clearBtn.addEventListener('click', () => resetForm());

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // simple feedback data
  const feedback = {rating: selected, comments: comments.value.trim()};
  // show thank you panel with fun emoji
  let emoji = '🎉';
  if (feedback.rating === '1') emoji = '😡';
  if (feedback.rating === '2') emoji = '😕';
  if (feedback.rating === '3') emoji = '😐';
  if (feedback.rating === '4') emoji = '🙂';
  if (feedback.rating === '5') emoji = '😍';
  thanksEmoji.textContent = emoji;
  form.classList.add('hidden');
  thankyou.classList.remove('hidden');

  // (Optional) you could POST feedback to server here
  console.log('Feedback submitted', feedback);
});

resetBtn.addEventListener('click', () => resetForm());

function resetForm(){
  form.reset();
  emojis.forEach(b => b.setAttribute('aria-checked','false'));
  selected = null;
  submitBtn.disabled = true;
  thankyou.classList.add('hidden');
  form.classList.remove('hidden');
}

// keyboard left/right navigation for emojis
let focusIndex = 0;
emojis.forEach((btn, idx) => {
  btn.tabIndex = 0;
  btn.addEventListener('focus', () => focusIndex = idx);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    focusIndex = Math.min(emojis.length - 1, focusIndex + 1);
    emojis[focusIndex].focus();
  }
  if (e.key === 'ArrowLeft') {
    focusIndex = Math.max(0, focusIndex - 1);
    emojis[focusIndex].focus();
  }
});