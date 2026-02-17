const progress = document.getElementById('progress');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const circles = document.querySelectorAll('.circle');

let currentActive = 1;

next.addEventListener('click', () => {
  currentActive++;
  if (currentActive > circles.length) currentActive = circles.length;
  update();
});

prev.addEventListener('click', () => {
  currentActive--;
  if (currentActive < 1) currentActive = 1;
  update();
});

circles.forEach((circle, idx) => {
  circle.addEventListener('click', () => {
    currentActive = idx + 1;
    update();
  });
});

function update() {
  circles.forEach((circle, idx) => {
    if (idx < currentActive) circle.classList.add('active');
    else circle.classList.remove('active');
  });

  const activeCount = document.querySelectorAll('.circle.active').length;
  const total = circles.length;
  const widthPercent = total === 1 ? 100 : ((activeCount - 1) / (total - 1)) * 100;
  progress.style.width = `${widthPercent}%`;

  prev.disabled = currentActive === 1;
  next.disabled = currentActive === total;
}

// initial render
update();