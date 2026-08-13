/* ==========================================================================
   StudyFlow — assistant.js
   Demo AI chat interface. No real API — responses are canned but tailored
   to keyword matches so the interface feels realistic.
   ========================================================================== */

const DEMO_RESPONSES = [
  {
    keywords: ['study plan', 'plan for my', 'exam'],
    reply: "Sure! Here's a suggested 5-day study plan for your UI/UX exam:\n\nDay 1 — Review design principles & heuristics (2 hrs)\nDay 2 — Practice wireframing & prototyping (2 hrs)\nDay 3 — Study color theory & typography (1.5 hrs)\nDay 4 — Mock case study + timed practice (2 hrs)\nDay 5 — Light review + rest before the exam\n\nWant me to add these sessions to your Study Planner?",
  },
  {
    keywords: ['summarize', 'notes', 'summary'],
    reply: "Happy to help summarize your notes! Paste the text you'd like summarized, or upload it, and I'll pull out the key concepts, definitions, and anything likely to show up on a test.",
  },
  {
    keywords: ['explain', 'topic', 'what is'],
    reply: "Sure — tell me which topic you'd like explained (for example, \"explain normalization in databases\") and I'll break it down step by step with a simple example.",
  },
  {
    keywords: ['prepare', 'exam', 'test'],
    reply: "Here's a quick exam prep checklist:\n\n1. Review your weakest topics first\n2. Do 2–3 practice questions per topic\n3. Use active recall instead of just re-reading\n4. Take short breaks every 25 minutes (try the Pomodoro Timer!)\n5. Get a full night's sleep before the exam\n\nWant a personalized checklist based on your upcoming assignments?",
  },
  {
    keywords: ['revision question', 'quiz', 'questions'],
    reply: "Here are a few sample revision questions:\n\n1. What are Nielsen's 10 usability heuristics?\n2. Explain the difference between UX and UI design.\n3. What is the purpose of a low-fidelity wireframe?\n\nWant more questions on a specific topic?",
  },
];

const FALLBACK_REPLIES = [
  "Got it! I can help with study plans, summaries, explanations, and revision questions. Try one of the suggestions below, or tell me more about what you need.",
  "I can help with that. Could you tell me a bit more — which course or topic is this for?",
];

document.addEventListener('DOMContentLoaded', () => {
  const chatWindow = document.getElementById('chat-window');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  if (!chatWindow) return;

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      sendMessage(chip.dataset.prompt || chip.textContent.trim());
    });
  });

  sendBtn.addEventListener('click', () => {
    if (input.value.trim()) sendMessage(input.value.trim());
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      e.preventDefault();
      sendMessage(input.value.trim());
    }
  });

  function sendMessage(text) {
    appendMessage('user', text);
    input.value = '';
    chatWindow.scrollTop = chatWindow.scrollHeight;
    showTyping();

    setTimeout(() => {
      removeTyping();
      const reply = getDemoReply(text);
      appendMessage('ai', reply);
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 900);
  }

  function appendMessage(role, text) {
    const wrap = document.createElement('div');
    wrap.className = `chat-msg ${role}`;
    wrap.innerHTML = `
      <div class="chat-avatar ${role === 'ai' ? 'ai' : 'you'}">
        ${role === 'ai' ? '<i class="fa-solid fa-sparkles"></i>' : '<i class="fa-solid fa-user"></i>'}
      </div>
      <div class="chat-bubble"></div>
    `;
    wrap.querySelector('.chat-bubble').textContent = text;
    chatWindow.appendChild(wrap);
  }

  function showTyping() {
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg ai';
    wrap.id = 'typing-indicator';
    wrap.innerHTML = `
      <div class="chat-avatar ai"><i class="fa-solid fa-sparkles"></i></div>
      <div class="chat-bubble"><div class="chat-typing"><span></span><span></span><span></span></div></div>
    `;
    chatWindow.appendChild(wrap);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }
  function removeTyping() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
  }

  function getDemoReply(text) {
    const lower = text.toLowerCase();
    const match = DEMO_RESPONSES.find((r) => r.keywords.some((k) => lower.includes(k)));
    if (match) return match.reply;
    return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
  }
});
