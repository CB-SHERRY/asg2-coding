const activities = [
  {
    id: "food-aid",
    category: "suggested",
    ngo: "Food Aid Foundation Malaysia",
    ngoInitials: "FA",
    title: "Food Aid Distribution",
    time: "9 AM",
    date: "12 July 2026",
    location: "Puchong Community Hall",
    vacancy: "12 slots left",
    distance: "Recently joined NGO",
    scope: "Packing dry food, sorting donated items, and assisting beneficiaries during collection.",
    description:
      "Support a local food distribution programme by helping the NGO prepare care packs and guide beneficiaries during the morning session.",
    hours: 4,
    image: "assets/activities/food-aid.jpg",
  },
  {
    id: "elderly-care",
    category: "suggested",
    ngo: "Community Care Malaysia",
    ngoInitials: "CC",
    title: "Elderly Companionship Visit",
    time: "10 AM",
    date: "18 July 2026",
    location: "Petaling Jaya Senior Centre",
    vacancy: "8 slots left",
    distance: "Matched with care interest",
    scope: "Conversation support, simple games, reading assistance, and activity setup.",
    description:
      "Spend time with elderly residents and help create a friendly social session for seniors who benefit from regular companionship.",
    hours: 3,
    image: "assets/activities/elderly-care.jpg",
  },
  {
    id: "river-cleanup",
    category: "nearby",
    ngo: "GreenSteps NGO",
    ngoInitials: "GS",
    title: "River Cleanup Challenge",
    time: "8 AM",
    date: "20 July 2026",
    location: "Klang River Walk",
    vacancy: "20 slots left",
    distance: "2.4 km away",
    scope: "Collecting litter, sorting recyclables, recording cleanup impact, and safety briefing support.",
    description:
      "Join a nearby environmental activity focused on river cleanliness and public awareness for sustainable communities.",
    hours: 5,
    image: "assets/activities/river-cleanup.jpg",
  },
  {
    id: "book-drive",
    category: "nearby",
    ngo: "TeachForward Malaysia",
    ngoInitials: "TF",
    title: "Children Reading Corner Setup",
    time: "2 PM",
    date: "22 July 2026",
    location: "Subang Jaya Learning Hub",
    vacancy: "6 slots left",
    distance: "3.1 km away",
    scope: "Arranging books, labelling reading materials, decorating shelves, and guiding children activities.",
    description:
      "Help set up a small reading corner for children and support education access through a community learning space.",
    hours: 3,
    image: "assets/activities/book-drive.jpg",
  },
];

const badgeTiers = [
  { id: "first-step", name: "First Step", hours: 0 },
  { id: "first-volunteer", name: "First Volunteer", hours: 4 },
  { id: "community-starter", name: "Community Starter", hours: 20 },
  { id: "community-hero", name: "Community Hero", hours: 40 },
];

const leaderboard = [
  { name: "Nur Aisyah", hours: 62 },
  { name: "Rajesh Kumar", hours: 58 },
  { name: "Lim Jia Mian", hours: 40, me: true },
  { name: "Chen Wei", hours: 36 },
  { name: "Priya Sharma", hours: 28 },
  { name: "Ahmad Faiz", hours: 24 },
  { name: "Wong Mei Ling", hours: 20 },
  { name: "Tan Zhi Hao", hours: 16 },
  { name: "Farah Zulkifli", hours: 12 },
  { name: "David Ng", hours: 8 },
];

const notifications = [
  { title: "New activity nearby", body: 'GreenSteps NGO posted "River Cleanup Challenge" · 2.4 km away' },
  { title: "Your activity starts soon", body: "Food Aid Distribution · 12 July 2026, 9 AM · Puchong Community Hall" },
  { title: "Badge unlocked!", body: "First Volunteer — you completed your first verified activity" },
];

const state = {
  selectedActivity: activities[0],
  hoursCompleted: 20,
  targetHours: 40,
  joinedActivity: null,
  badgeUnlocked: false,
  donationsMade: 50,
  donationsTarget: 100,
  history: [
    { title: "Shelter Cleanup", type: "Volunteering", ngo: "Supporting Animal Welfare (SAW)", completed: "10 June 2026 · 3PM" },
    { title: "Food Fund Donation", type: "Donation", ngo: "Food Aid Foundation Malaysia", completed: "1 June 2026 · 1PM" },
  ],
  filter: "all",
  searchQuery: "",
  unlockedBadges: ["first-step", "community-starter"],
};

const STORAGE_KEY = "kindchain-state";

function saveState() {
  const persist = {
    hoursCompleted: state.hoursCompleted,
    donationsMade: state.donationsMade,
    history: state.history,
    badgeUnlocked: state.badgeUnlocked,
    joinedActivity: state.joinedActivity,
    unlockedBadges: state.unlockedBadges,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    Object.assign(state, JSON.parse(raw));
  } catch (e) {
    console.warn("State load failed", e);
  }
}

const suggestedList = document.querySelector("#suggested-list");
const nearbyList = document.querySelector("#nearby-list");
const suggestedCount = document.querySelector("#suggested-count");
const nearbyCount = document.querySelector("#nearby-count");
const detailNgo = document.querySelector("#detail-ngo");
const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
const detailTime = document.querySelector("#detail-time");
const detailLocation = document.querySelector("#detail-location");
const detailVacancy = document.querySelector("#detail-vacancy");
const detailScope = document.querySelector("#detail-scope");
const joinStatus = document.querySelector("#join-status");
const hoursLabel = document.querySelector("#hours-label");
const progressFill = document.querySelector("#progress-fill");
const progressHint = document.querySelector("#progress-hint");
const badgeRow = document.querySelector("#badge-row");
const badgeModal = document.querySelector("#badge-modal");
const badgeText = document.querySelector("#badge-text");
const eventVideo = document.querySelector("#event-video");
const videoPlaceholder = document.querySelector("#video-placeholder");

function renderActivityList(container, category) {
  const q = state.searchQuery.toLowerCase();
  let filtered = activities.filter((a) => {
    if (category && a.category !== category) return false;
    if (state.filter !== "all" && a.category !== state.filter) return false;
    if (q && !(a.title + a.ngo + a.description).toLowerCase().includes(q)) return false;
    return true;
  });

  container.innerHTML = filtered
    .map(
      (activity) => `
        <button class="activity-card" type="button" data-activity-id="${activity.id}">
          <img class="activity-hero"
            src="${activity.image}"
            alt="${activity.title} — ${activity.ngo}"
            onerror="this.style.display='none'"
          />
          <div class="ngo-badge">
            <span class="ngo-logo">${activity.ngoInitials}</span>
            ${activity.ngo}
          </div>
          <h3>${activity.title}</h3>
          <p>${activity.description}</p>
          <div class="card-meta">
            <span class="pill">${activity.distance}</span>
            <span class="pill">${activity.vacancy}</span>
          </div>
        </button>
      `
    )
    .join("");

  container.querySelectorAll(".activity-card").forEach((card) => {
    card.addEventListener("click", () => {
      const activity = activities.find((item) => item.id === card.dataset.activityId);
      if (activity) {
        selectActivity(activity);
        showScreen("detail-screen");
      }
    });
  });

  return filtered.length;
}

function renderHome() {
  const sCount = renderActivityList(suggestedList, "suggested");
  const nCount = renderActivityList(nearbyList, "nearby");
  suggestedCount.textContent = `${sCount} posts`;
  nearbyCount.textContent = `${nCount} posts`;
  renderDots();
}

function renderDots() {
  const cards = document.querySelectorAll("#nearby-list .activity-card");
  const dotsEl = document.querySelector("#suggested-dots");
  dotsEl.innerHTML = Array.from({ length: cards.length }, (_, i) =>
    `<span class="dot ${i === 0 ? "active" : ""}"></span>`
  ).join("");
}

function selectActivity(activity) {
  state.selectedActivity = activity;
  detailNgo.textContent = activity.ngo;
  detailTitle.textContent = activity.title;
  detailDescription.textContent = activity.description;
  detailTime.textContent = `${activity.date}, ${activity.time}`;
  detailLocation.textContent = activity.location;
  detailVacancy.textContent = activity.vacancy;
  detailScope.textContent = activity.scope;
  joinStatus.textContent = "";
}

function showScreen(targetId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.id === targetId);
  });

  document.querySelectorAll(".nav-item[data-target]").forEach((item) => {
    const isActive = item.dataset.target === targetId;
    item.classList.toggle("active", isActive);
    if (item.hasAttribute("aria-current")) {
      item.setAttribute("aria-current", isActive ? "page" : "false");
    }
  });
}

function speakJoinConfirmation(activity) {
  if (!("speechSynthesis" in window)) {
    joinStatus.textContent = "Voice confirmation is not supported in this browser.";
    return;
  }

  window.speechSynthesis.cancel();
  const message = `You have joined ${activity.title} at ${activity.time}.`;
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}

function playBadgeSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const now = context.currentTime;
  const gain = context.createGain();
  gain.connect(context.destination);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.08);
    oscillator.connect(gain);
    oscillator.start(now + index * 0.08);
    oscillator.stop(now + 0.52 + index * 0.04);
  });
}

function updateProgress() {
  const percent = Math.min((state.hoursCompleted / state.targetHours) * 100, 100);
  hoursLabel.textContent = `${state.hoursCompleted} / ${state.targetHours} hours`;
  progressFill.style.width = `${percent}%`;

  if (state.hoursCompleted >= state.targetHours) {
    progressHint.textContent = "Target completed. Your certificate is ready to export.";
  } else {
    const remaining = state.targetHours - state.hoursCompleted;
    progressHint.textContent = `${remaining} more verified hours needed to unlock the Community Starter certificate.`;
  }
}

function renderDonations() {
  const percent = Math.min((state.donationsMade / state.donationsTarget) * 100, 100);
  document.querySelector("#donations-label").textContent = `RM${state.donationsMade} / RM${state.donationsTarget}`;
  document.querySelector("#donations-fill").style.width = `${percent}%`;
}

function addToHistory(activity, type) {
  const now = new Date();
  const date =
    now.toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric" }) +
    " · " +
    now.toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
  state.history.unshift({ title: activity.title, type, ngo: activity.ngo, completed: date });
  saveState();
  renderHistory();
}

function renderHistory() {
  const list = document.querySelector("#history-list");
  if (state.history.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">No history yet</p>
        <p>Join your first activity to start building your volunteer record.</p>
        <button class="primary-button" type="button" onclick="showScreen('home-screen')">Find activities</button>
      </div>`;
    return;
  }
  list.innerHTML = state.history
    .map(
      (h) => `
    <div class="history-card">
      <div class="history-head">
        <h3>${h.title}</h3>
        <span class="pill type-pill">${h.type}</span>
      </div>
      <p>by <strong>${h.ngo}</strong></p>
      <p>Completed on ${h.completed}</p>
    </div>
  `
    )
    .join("");
}

function checkBadges() {
  badgeTiers.forEach((tier) => {
    if (state.hoursCompleted >= tier.hours && !state.unlockedBadges.includes(tier.id)) {
      state.unlockedBadges.push(tier.id);
      badgeText.textContent = `You've reached ${tier.hours} hours and unlocked ${tier.name}!`;
      document.querySelector("#badge-title").textContent = `New Badge: ${tier.name}`;
      badgeModal.classList.add("active");
      playBadgeSound();
    }
  });
  renderBadges();
  saveState();
}

function renderBadges() {
  badgeRow.innerHTML = badgeTiers
    .map(
      (t) =>
        `<div class="small-badge ${state.unlockedBadges.includes(t.id) ? "earned" : ""}">${t.name}</div>`
    )
    .join("");
}

function donate() {
  state.donationsMade = Math.min(state.donationsMade + 10, state.donationsTarget);
  addToHistory({ title: "Community Donation", ngo: "KindChain Fund" }, "Donation");
  renderDonations();
  saveState();
  if (state.donationsMade >= state.donationsTarget) {
    badgeText.textContent = "You unlocked the Super Donor badge!";
    document.querySelector("#badge-title").textContent = "New Badge: Super Donor";
    badgeModal.classList.add("active");
    playBadgeSound();
  }
}

function renderLeaderboard() {
  const list = leaderboard
    .map((l) => (l.me ? { ...l, hours: state.hoursCompleted } : l))
    .sort((a, b) => b.hours - a.hours);
  document.querySelector("#leaderboard-list").innerHTML = list
    .map(
      (l, i) =>
        `<li class="${l.me ? "me" : ""}"><span>#${i + 1} ${l.name}</span><span>${l.hours} hrs</span></li>`
    )
    .join("");
}

function renderNotifications() {
  document.querySelector("#notification-list").innerHTML = notifications
    .map((n) => `<li><h4>${n.title}</h4><p>${n.body}</p></li>`)
    .join("");
}

function joinSelectedActivity() {
  const activity = state.selectedActivity;
  state.joinedActivity = activity;
  state.hoursCompleted = Math.min(state.hoursCompleted + activity.hours, state.targetHours);

  joinStatus.textContent = `Joined successfully. Voice confirmation is playing for ${activity.title}.`;
  speakJoinConfirmation(activity);
  updateProgress();
  addToHistory(activity, "Volunteering");
  checkBadges();
  saveState();
}

function setupNavigation() {
  document.querySelectorAll(".nav-item[data-target]").forEach((item) => {
    item.addEventListener("click", () => {
      if (item.dataset.target === "detail-screen") {
        selectActivity(state.selectedActivity);
      }
      showScreen(item.dataset.target);
    });
  });

  document.querySelector("#profile-shortcut").addEventListener("click", () => showScreen("profile-screen"));
  document.querySelector("#back-home-button").addEventListener("click", () => showScreen("home-screen"));
  document.querySelector("#join-button").addEventListener("click", joinSelectedActivity);

  document.querySelector("#close-badge-button").addEventListener("click", () => {
    badgeModal.classList.remove("active");
    showScreen("profile-screen");
  });

  document.querySelector("#donate-button").addEventListener("click", donate);

  document.querySelector("#leaderboard-btn").addEventListener("click", () => {
    renderLeaderboard();
    document.querySelector("#leaderboard-modal").classList.add("active");
  });

  document.querySelector("#close-leaderboard-button").addEventListener("click", () => {
    document.querySelector("#leaderboard-modal").classList.remove("active");
  });

  document.querySelector("#bell-button").addEventListener("click", () => {
    renderNotifications();
    document.querySelector("#notifications-modal").classList.add("active");
  });

  document.querySelector("#close-notifications-button").addEventListener("click", () => {
    document.querySelector("#notifications-modal").classList.remove("active");
  });

  document.querySelectorAll("#cert-row .small-badge").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector("#cert-activity").textContent = btn.dataset.certTitle;
      document.querySelector("#cert-ngo").textContent = btn.dataset.certNgo;
      document.querySelector("#cert-date").textContent = btn.dataset.certDate;
      document.querySelector("#certificate-modal").classList.add("active");
    });
  });

  document.querySelector("#close-certificate-button").addEventListener("click", () => {
    document.querySelector("#certificate-modal").classList.remove("active");
  });

  document.querySelector("#logout-button").addEventListener("click", () => {
    if (confirm("Log out and reset progress?")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
        c.setAttribute("aria-selected", String(c === chip));
      });
      state.filter = chip.dataset.filter;
      renderHome();
    });
  });

  document.querySelector("#activity-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderHome();
  });

  document.querySelector(".carousel-track").addEventListener("scroll", (e) => {
    const idx = Math.round(e.target.scrollLeft / e.target.offsetWidth);
    document.querySelectorAll("#suggested-dots .dot").forEach((d, i) => d.classList.toggle("active", i === idx));
  });
}

function setupVideoPlaceholder() {
  eventVideo.addEventListener("loadeddata", () => {
    videoPlaceholder.classList.add("hidden");
  });

  eventVideo.addEventListener("error", () => {
    videoPlaceholder.classList.remove("hidden");
  });
}

loadState();
renderHome();
selectActivity(state.selectedActivity);
updateProgress();
renderDonations();
renderHistory();
renderBadges();
setupNavigation();
setupVideoPlaceholder();
