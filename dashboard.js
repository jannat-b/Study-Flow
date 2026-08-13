/* ==========================================================================
   StudyFlow — dashboard.js
   Task completion toggling + weekly study progress chart.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTaskList();
  initWeeklyChart();
});

/* ---------- Today's tasks ---------- */
function initTaskList() {
  const items = document.querySelectorAll('#today-tasks .task-item');
  const countEl = document.getElementById('tasks-remaining-count');

  function updateCount() {
    const remaining = document.querySelectorAll('#today-tasks .task-check.checked').length;
    const total = items.length;
    if (countEl) countEl.textContent = `${total - remaining} of ${total} done`;
  }

  items.forEach((item) => {
    const check = item.querySelector('.task-check');
    const title = item.querySelector('.task-title');
    item.addEventListener('click', () => {
      check.classList.toggle('checked');
      title.classList.toggle('done');
      check.innerHTML = check.classList.contains('checked') ? '<i class="fa-solid fa-check"></i>' : '';
      updateCount();
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'checkbox');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    });
  });

  updateCount();
}

/* ---------- Weekly study progress chart ---------- */
function initWeeklyChart() {
  const canvas = document.getElementById('weekly-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const styles = getComputedStyle(document.documentElement);
  const primary = styles.getPropertyValue('--primary').trim() || '#4F46E5';
  const secondary = styles.getPropertyValue('--secondary').trim() || '#7C3AED';
  const textSecondary = styles.getPropertyValue('--text-secondary').trim() || '#64748B';
  const border = styles.getPropertyValue('--border').trim() || '#E2E8F0';

  const gradient = canvas.getContext('2d').createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, primary);
  gradient.addColorStop(1, secondary);

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Study hours',
        data: [3.5, 4, 2.5, 4.5, 3, 1.5, 2],
        backgroundColor: gradient,
        borderRadius: 8,
        maxBarThickness: 34,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: border },
          ticks: { color: textSecondary, font: { size: 11 } },
        },
        x: {
          grid: { display: false },
          ticks: { color: textSecondary, font: { size: 12, weight: '600' } },
        },
      },
    },
  });
}
