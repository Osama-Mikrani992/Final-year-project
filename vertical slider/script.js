const upBtn = document.getElementById('up');
const downBtn = document.getElementById('down');
const leftSlide = document.getElementById('left-slide');
const rightSlide = document.getElementById('right-slide');
const slidesCount = rightSlide.querySelectorAll('.slide').length;
let activeIndex = 0;
const handle = document.getElementById('handle');
const container = document.querySelector('.slider-container');

// position left slide so its last item is visible first
leftSlide.style.transform = `translateY(-${(slidesCount - 1) * 100}vh)`;

upBtn.addEventListener('click', () => changeSlide('up'));
downBtn.addEventListener('click', () => changeSlide('down'));

function changeSlide(direction) {
  if (direction === 'up') {
    activeIndex++;
    if (activeIndex > slidesCount - 1) activeIndex = 0;
  } else {
    activeIndex--;
    if (activeIndex < 0) activeIndex = slidesCount - 1;
  }

  updatePositionFromIndex();
}

function updatePositionFromIndex(){
  rightSlide.style.transform = `translateY(-${activeIndex * 100}vh)`;
  leftSlide.style.transform = `translateY(-${(slidesCount - 1 - activeIndex) * 100}vh)`;

  // update handle position
  if (handle) {
    const percent = slidesCount === 1 ? 0 : (activeIndex / (slidesCount - 1));
    handle.style.top = `${percent * 100}%`;
  }
}

// keyboard support
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') changeSlide('up');
  if (e.key === 'ArrowDown') changeSlide('down');
});

// optional autoplay (comment out if not wanted)
// setInterval(() => changeSlide('up'), 5000);

// Pointer dragging for handle
if (handle) {
  let dragging = false;

  handle.addEventListener('pointerdown', (e) => {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = container.getBoundingClientRect();
    let y = e.clientY - rect.top;
    let percent = y / rect.height;
    percent = Math.max(0, Math.min(1, percent));
    // update handle position visually
    handle.style.top = `${percent * 100}%`;
    // compute index and update slides accordingly
    const idx = Math.round(percent * (slidesCount - 1));
    if (idx !== activeIndex) {
      activeIndex = idx;
      updatePositionFromIndex();
    }
  });

  const endDrag = (e) => {
    dragging = false;
    try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
  };

  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
  // also allow clicking on container to jump
  container.addEventListener('click', (e) => {
    // ignore clicks on controls
    if (e.target.closest('.control')) return;
    const rect = container.getBoundingClientRect();
    let y = e.clientY - rect.top;
    let percent = y / rect.height;
    percent = Math.max(0, Math.min(1, percent));
    activeIndex = Math.round(percent * (slidesCount - 1));
    updatePositionFromIndex();
  });
}

// initial render
updatePositionFromIndex();
