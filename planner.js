/* ==========================================================================
   StudyFlow — planner.js
   Working Pomodoro timer (25:00 focus / 5:00 break).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', initPomodoro);

function initPomodoro() {
  const timeEl = document.getElementById('pomodoro-time');
  const modeEl = document.getElementById('pomodoro-mode');
  const startBtn = document.getElementById('pomodoro-start');
  const pauseBtn = document.getElementById('pomodoro-pause');
  const resetBtn = document.getElementById('pomodoro-reset');
  const ring = document.getElementById('pomodoro-ring');
  if (!timeEl || !startBtn) return;

  const FOCUS_SECONDS = 25 * 60;
  const BREAK_SECONDS = 5 * 60;

  let remaining = FOCUS_SECONDS;
  let total = FOCUS_SECONDS;
  let isBreak = false;
  let timerId = null;

  function render() {
    const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
    const secs = (remaining % 60).toString().padStart(2, '0');
    timeEl.textContent = `${mins}:${secs}`;
    modeEl.textContent = isBreak ? 'Break' : 'Focus';
    const progress = 1 - remaining / total;
    if (ring) ring.style.setProperty('--progress', progress);
    document.title = `${mins}:${secs} — StudyFlow Planner`;
  }

  function tick() {
    if (remaining <= 0) {
      isBreak = !isBreak;
      total = isBreak ? BREAK_SECONDS : FOCUS_SECONDS;
      remaining = total;
      showToast(isBreak ? 'Focus session complete — take a 5 minute break.' : 'Break over — back to focus.', 'success');
      render();
      return;
    }
    remaining -= 1;
    render();
  }

  startBtn.addEventListener('click', () => {
    if (timerId) return;
    timerId = setInterval(tick, 1000);
    startBtn.disabled = true;
    pauseBtn.disabled = false;
  });

  pauseBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    isBreak = false;
    total = FOCUS_SECONDS;
    remaining = FOCUS_SECONDS;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    document.title = 'Study Planner — StudyFlow';
    render();
  });

  pauseBtn.disabled = true;
  render();
}
