/* ==========================================================================
   StudyFlow — calendar.js
   Month navigation + Add Event modal. Events persist in localStorage so
   they survive a page refresh (no backend required).
   ========================================================================== */

const STORAGE_KEY = 'studyflow-calendar-events';
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

let calState = { year: new Date().getFullYear(), month: new Date().getMonth() };

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  seedDefaultEvents();
  renderCalendar();

  document.getElementById('cal-prev').addEventListener('click', () => shiftMonth(-1));
  document.getElementById('cal-next').addEventListener('click', () => shiftMonth(1));
  document.getElementById('cal-today').addEventListener('click', () => {
    calState = { year: new Date().getFullYear(), month: new Date().getMonth() };
    renderCalendar();
  });

  const addBtn = document.getElementById('open-add-event');
  if (addBtn) addBtn.addEventListener('click', () => openModal('add-event-modal'));

  const closeBtns = document.querySelectorAll('[data-close="add-event-modal"]');
  closeBtns.forEach((b) => b.addEventListener('click', () => closeModal('add-event-modal')));

  const form = document.getElementById('add-event-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('event-title').value.trim();
      const date = document.getElementById('event-date').value;
      const time = document.getElementById('event-time').value;
      const type = document.getElementById('event-type').value;

      if (!title || !date) {
        showToast('Please fill in the event title and date.', 'error');
        return;
      }

      const events = getEvents();
      events.push({ id: Date.now(), title, date, time, type });
      saveEvents(events);
      form.reset();
      closeModal('add-event-modal');
      showToast('Event added to your calendar.', 'success');

      const [y, m] = date.split('-').map(Number);
      calState = { year: y, month: m - 1 };
      renderCalendar();
    });
  }
});

function shiftMonth(delta) {
  let { year, month } = calState;
  month += delta;
  if (month < 0) { month = 11; year -= 1; }
  if (month > 11) { month = 0; year += 1; }
  calState = { year, month };
  renderCalendar();
}

function getEvents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function saveEvents(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function seedDefaultEvents() {
  if (localStorage.getItem(STORAGE_KEY)) return;
  const y = new Date().getFullYear();
  const m = String(new Date().getMonth() + 1).padStart(2, '0');
  const pad = (n) => String(n).padStart(2, '0');
  const demo = [
    { id: 1, title: 'UI/UX Case Study Due', date: `${y}-${m}-${pad(20)}`, time: '23:59', type: 'assignment' },
    { id: 2, title: 'Database Midterm', date: `${y}-${m}-${pad(14)}`, time: '10:00', type: 'exam' },
    { id: 3, title: 'Study Session — Networks', date: `${y}-${m}-${pad(8)}`, time: '16:00', type: 'study' },
    { id: 4, title: 'Portfolio Submission', date: `${y}-${m}-${pad(25)}`, time: '18:00', type: 'deadline' },
  ];
  saveEvents(demo);
}

function renderCalendar() {
  const { year, month } = calState;
  const grid = document.getElementById('calendar-grid');
  const label = document.getElementById('calendar-month-label');
  label.textContent = `${MONTH_NAMES[month]} ${year}`;

  const weekdayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  grid.innerHTML = weekdayNames.map((d) => `<div class="calendar-weekday">${d}</div>`).join('');

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const events = getEvents();
  const today = new Date();

  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - firstDay + 1;
    let cellDate, isOtherMonth = false;

    if (dayNum < 1) {
      cellDate = new Date(year, month - 1, daysInPrevMonth + dayNum);
      isOtherMonth = true;
    } else if (dayNum > daysInMonth) {
      cellDate = new Date(year, month + 1, dayNum - daysInMonth);
      isOtherMonth = true;
    } else {
      cellDate = new Date(year, month, dayNum);
    }

    const iso = `${cellDate.getFullYear()}-${String(cellDate.getMonth() + 1).padStart(2, '0')}-${String(cellDate.getDate()).padStart(2, '0')}`;
    const isToday = !isOtherMonth &&
      cellDate.getFullYear() === today.getFullYear() &&
      cellDate.getMonth() === today.getMonth() &&
      cellDate.getDate() === today.getDate();

    const dayEvents = events.filter((ev) => ev.date === iso);

    const cell = document.createElement('div');
    cell.className = `calendar-cell ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'today' : ''} ${dayEvents.length ? 'has-event' : ''}`;
    cell.innerHTML = `
      <div class="calendar-date">${cellDate.getDate()}</div>
      ${dayEvents.map((ev) => `<div class="calendar-event type-${ev.type}" title="${escapeHtml(ev.title)}">${escapeHtml(ev.title)}</div>`).join('')}
    `;
    grid.appendChild(cell);
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
