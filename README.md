# StudyFlow — Smart Study Planner & Assignment Tracker

A fully static, responsive front-end for a university UI/UX project. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no backend, no build step.

## What's inside

All files live directly in the repository root (no subfolders) — this matches GitHub Pages serving the repo root directly.

```
studyflow/
├── index.html          Login page
├── dashboard.html       Main dashboard
├── planner.html          Study planner + Pomodoro timer
├── calendar.html          Calendar with add-event modal
├── assignments.html       Kanban assignment tracker
├── assistant.html          AI assistant (demo chat)
├── progress.html            Analytics & achievements
├── profile.html              Student profile
├── settings.html              Account, notifications, dark mode
├── style.css            Design tokens + app shell (sidebar/topbar/nav)
├── login.css             Login page styles
├── dashboard.css          Styles for all internal app pages
├── main.js              Shared: mobile menu, dark mode, toasts, modals
├── login.js               Form validation
├── dashboard.js            Tasks + weekly chart
├── planner.js               Pomodoro timer
├── calendar.js                Month view + events (localStorage)
├── assignments.js              Kanban CRUD + drag/drop (localStorage)
├── assistant.js                  Demo AI chat
└── settings.js                    Theme tiles + save feedback
```

All art is inline SVG or Font Awesome icons, so there are no image files to manage.

## Running it locally

No installation is required — it's plain HTML/CSS/JS. Two options:

**Option A — just open the file**
Double-click `index.html` and it will open in your browser. (A couple of features, like `localStorage`, work fine this way.)

**Option B — a local server (recommended, avoids any browser file-access quirks)**
If you have Python installed:

```bash
cd studyflow
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

If you have Node/npm installed instead:

```bash
cd studyflow
npx serve .
```

## Uploading to GitHub

1. Create a new repository on GitHub (e.g. `studyflow`).
2. In your project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: StudyFlow"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/studyflow.git
   git push -u origin main
   ```

## Enabling GitHub Pages

1. On GitHub, open your repository → **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
4. Wait about a minute, then refresh — GitHub will show your live URL, typically:
   ```
   https://YOUR-USERNAME.github.io/studyflow/
   ```
5. Visit that link — `index.html` (the login page) loads automatically.

## Notes for your write-up

- All data (assignments, calendar events, theme choice) is stored in the browser's `localStorage`, so it's personal to each device/browser and resets if storage is cleared.
- The AI Assistant uses pre-written demo responses — there's no real API call, matching the "no backend" requirement.
- Login accepts any non-empty, valid-format email/password (no real authentication) and simply navigates to the dashboard.
- Colors, spacing, and type scale are all defined as CSS variables in `css/style.css`, so re-theming is a matter of editing one `:root` block.
