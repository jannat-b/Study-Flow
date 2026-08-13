/* ==========================================================================
   StudyFlow — assignments.js
   Kanban-style assignment tracker: add / edit / delete / drag between
   columns / filter by priority / search. Persists to localStorage.
   ========================================================================== */

const ASSIGN_KEY = 'studyflow-assignments';
let editingId = null;
let activeFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById('kanban-board');
  if (!board) return;

  seedDefaultAssignments();
  renderBoard();
  initDropzones();

  document.getElementById('open-add-assignment').addEventListener('click', () => {
    editingId = null;
    document.getElementById('assignment-modal-title').textContent = 'Add Assignment';
    document.getElementById('assignment-form').reset();
    openModal('assignment-modal');
  });

  document.querySelectorAll('[data-close="assignment-modal"]').forEach((b) =>
    b.addEventListener('click', () => closeModal('assignment-modal'))
  );

  document.getElementById('assignment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('a-title').value.trim();
    const course = document.getElementById('a-course').value.trim();
    const due = document.getElementById('a-due').value;
    const priority = document.getElementById('a-priority').value;
    const progress = Number(document.getElementById('a-progress').value) || 0;
    const status = document.getElementById('a-status').value;

    if (!title || !course) {
      showToast('Please add a title and course.', 'error');
      return;
    }

    const items = getAssignments();
    if (editingId) {
      const idx = items.findIndex((i) => i.id === editingId);
      if (idx > -1) items[idx] = { ...items[idx], title, course, due, priority, progress, status };
      showToast('Assignment updated.', 'success');
    } else {
      items.push({ id: Date.now(), title, course, due, priority, progress, status });
      showToast('Assignment added.', 'success');
    }
    saveAssignments(items);
    closeModal('assignment-modal');
    renderBoard();
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.priority;
      renderBoard();
    });
  });

  document.getElementById('assignment-search').addEventListener('input', renderBoard);
});

function getAssignments() {
  try { return JSON.parse(localStorage.getItem(ASSIGN_KEY)) || []; }
  catch (e) { return []; }
}
function saveAssignments(items) { localStorage.setItem(ASSIGN_KEY, JSON.stringify(items)); }

function seedDefaultAssignments() {
  if (localStorage.getItem(ASSIGN_KEY)) return;
  const demo = [
    { id: 1, title: 'UI/UX Case Study', course: 'UI/UX Design', due: '2026-08-20', priority: 'high', progress: 40, status: 'todo' },
    { id: 2, title: 'Software Testing Report', course: 'Software Testing', due: '2026-08-18', priority: 'medium', progress: 10, status: 'todo' },
    { id: 3, title: 'ER Diagram Assignment', course: 'Database', due: '2026-08-22', priority: 'low', progress: 60, status: 'in-progress' },
    { id: 4, title: 'Network Topology Lab', course: 'Computer Networks', due: '2026-08-16', priority: 'high', progress: 75, status: 'in-progress' },
    { id: 5, title: 'Portfolio Website', course: 'Programming', due: '2026-08-10', priority: 'medium', progress: 100, status: 'completed' },
  ];
  saveAssignments(demo);
}

function renderBoard() {
  const items = getAssignments();
  const searchTerm = (document.getElementById('assignment-search').value || '').toLowerCase();

  const filtered = items.filter((i) => {
    const matchesPriority = activeFilter === 'all' || i.priority === activeFilter;
    const matchesSearch = i.title.toLowerCase().includes(searchTerm) || i.course.toLowerCase().includes(searchTerm);
    return matchesPriority && matchesSearch;
  });

  ['todo', 'in-progress', 'completed'].forEach((status) => {
    const zone = document.querySelector(`.kanban-dropzone[data-status="${status}"]`);
    const countEl = document.querySelector(`.kanban-count[data-status-count="${status}"]`);
    const columnItems = filtered.filter((i) => i.status === status);
    countEl.textContent = columnItems.length;

    if (!columnItems.length) {
      zone.innerHTML = `<div class="empty-state"><i class="fa-regular fa-folder-open"></i><p>No assignments here yet.</p></div>`;
      return;
    }

    zone.innerHTML = columnItems.map((item) => `
      <div class="kanban-card" draggable="true" data-id="${item.id}">
        <div class="kanban-card-top">
          <span class="course-tag">${escapeHtml(item.course)}</span>
          <span class="badge badge-${item.priority}">${capitalize(item.priority)}</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <div class="due"><i class="fa-regular fa-calendar"></i> ${formatDate(item.due)}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${item.progress}%"></div></div>
        <div class="kanban-card-actions">
          <button class="card-icon-btn" data-edit="${item.id}" aria-label="Edit assignment"><i class="fa-solid fa-pen"></i></button>
          <button class="card-icon-btn" data-delete="${item.id}" aria-label="Delete assignment"><i class="fa-solid fa-trash"></i></button>
          ${item.status !== 'completed' ? `<button class="card-icon-btn" data-complete="${item.id}" aria-label="Mark complete"><i class="fa-solid fa-check"></i></button>` : ''}
        </div>
      </div>
    `).join('');
  });

  attachCardEvents();
  attachDragEvents();
}

function attachCardEvents() {
  document.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.edit);
      const item = getAssignments().find((i) => i.id === id);
      if (!item) return;
      editingId = id;
      document.getElementById('assignment-modal-title').textContent = 'Edit Assignment';
      document.getElementById('a-title').value = item.title;
      document.getElementById('a-course').value = item.course;
      document.getElementById('a-due').value = item.due;
      document.getElementById('a-priority').value = item.priority;
      document.getElementById('a-progress').value = item.progress;
      document.getElementById('a-status').value = item.status;
      openModal('assignment-modal');
    });
  });

  document.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.delete);
      const items = getAssignments().filter((i) => i.id !== id);
      saveAssignments(items);
      renderBoard();
      showToast('Assignment deleted.', 'success');
    });
  });

  document.querySelectorAll('[data-complete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.complete);
      const items = getAssignments();
      const item = items.find((i) => i.id === id);
      if (item) { item.status = 'completed'; item.progress = 100; }
      saveAssignments(items);
      renderBoard();
      showToast('Marked as completed. Nice work!', 'success');
    });
  });
}

function attachDragEvents() {
  document.querySelectorAll('.kanban-card').forEach((card) => {
    card.addEventListener('dragstart', () => card.classList.add('dragging'));
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  });
}

function initDropzones() {
  document.querySelectorAll('.kanban-dropzone').forEach((zone) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.closest('.kanban-column').classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => {
      zone.closest('.kanban-column').classList.remove('drag-over');
    });
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.closest('.kanban-column').classList.remove('drag-over');
      const dragging = document.querySelector('.kanban-card.dragging');
      if (!dragging) return;
      const id = Number(dragging.dataset.id);
      const items = getAssignments();
      const item = items.find((i) => i.id === id);
      if (item) {
        item.status = zone.dataset.status;
        if (zone.dataset.status === 'completed') item.progress = 100;
        saveAssignments(items);
        renderBoard();
      }
    });
  });
}

function formatDate(iso) {
  if (!iso) return 'No due date';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
