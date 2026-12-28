// 1. DATA
/* const careers = {
  python:    { name: "Python Developer", roadmapUrl: "https://roadmap.sh/python", project: "Student Expense Tracker", degreeField: "Computer Science or Software Engineering", cert: "PCAP: Certified Associate in Python Programming",
               skills: ["Python basics", "HTML", "CSS", "SQL", "APIs", "Flask"] },
  fullstack: { name: "Full-Stack Developer", roadmapUrl: "https://roadmap.sh/full-stack", project: "Task Manager Web App", degreeField: "Computer Science or Software Engineering", cert: "Meta Full-Stack Developer certificate or freeCodeCamp Full-Stack",
               skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git"] },
  data:      { name: "Data Analyst", roadmapUrl: "https://roadmap.sh/data-analyst", project: "Sales Dashboard", degreeField: "Statistics, Data Science or Computer Science", cert: "Google Data Analytics Professional Certificate",
               skills: ["Excel", "SQL", "Python basics", "Statistics", "Data visualization"] }
}; */

let careers = {};   // filled from the API when the page loads

const NEXT  = { todo: "learning", learning: "done", done: "todo" };   // click cycle
const LABEL = { todo: "To learn", learning: "Learning", done: "Done" };
const ICON  = { todo: "bi-lock", learning: "bi-hourglass-split", done: "bi-check-lg" };

// 2. SHARED STATE (saved in the browser, so it survives refresh)
let career = localStorage.getItem("cp_career") || "python";
let status = JSON.parse(localStorage.getItem("cp_status") || "{}");
let chat = null;                                    // guided chat step (null = choose career)

const $ = id => document.getElementById(id);
const skills = () => careers[career].skills;
const st = s => status[career + "|" + s] || "todo";   // status of one skill
function save() { localStorage.setItem("cp_career", career); localStorage.setItem("cp_status", JSON.stringify(status)); }

// 3. NUMBERS USED BY EVERY VIEW
function stats() {
  const k = skills(), n = x => k.filter(s => st(s) === x).length;
  return { total: k.length, todo: n("todo"), learning: n("learning"), done: n("done"),
           pct: Math.round(n("done") / k.length * 100), next: k.find(s => st(s) !== "done") };
}

// 4. DRAW ALL FIVE VIEWS FROM THE SAME STATE
function render() {
  const c = careers[career], t = stats(), k = skills();
  $("career").value = career;

  // Trail
  $("v-trail").innerHTML = k.map((s, i) => `
    <div class="stop ${st(s)}" data-skill="${s}"><span class="dot">${i + 1}</span>
      <div><strong>${s}</strong><small>${LABEL[st(s)]}</small></div></div>`).join("") +
    `<div class="stop todo"><span class="dot"><i class="bi bi-flag-fill"></i></span>
      <div><strong>${c.name}</strong><small>Your goal</small></div></div>`;

  // Dashboard
  $("v-dash").innerHTML = `<div class="row g-3 align-items-center">
    <div class="col-12 col-md-4"><div class="ring" style="--p:${t.pct}"><span>${t.pct}%</span></div></div>
    <div class="col-12 col-md-8"><div class="row g-3">
      <div class="col-6"><div class="stat"><small>Career goal</small><strong>${c.name}</strong></div></div>
      <div class="col-6"><div class="stat"><small>Next learning task</small><strong>${t.next ? "Learn " + t.next : "All done!"}</strong></div></div>
      <div class="col-6"><div class="stat"><small>Skills to develop</small><strong>${t.todo + t.learning} of ${t.total}</strong></div></div>
      <div class="col-6"><div class="stat"><small>Suggested project</small><strong>${c.project}</strong></div></div>
      <div class="col-12">
        <a class="btn btn-coral btn-sm" href="${c.roadmapUrl}" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i> Full ${c.name} roadmap on roadmap.sh</a>
        <small class="d-block mt-1 text-muted">Opens roadmap.sh, a community project. The content belongs to its authors.</small>
      </div>
    </div></div></div>`;

  // Skill tree
  $("v-tree").innerHTML = `<div class="root">${c.name}</div><div class="vline"></div><div class="branches">` +
    k.map(s => `<div class="node ${st(s)}" data-skill="${s}"><i class="bi ${ICON[st(s)]}"></i>${s}</div>`).join("") + `</div>`;

  // Board
  $("v-board").innerHTML = `<div class="row g-3">` + ["todo", "learning", "done"].map(x => `
    <div class="col-12 col-md-4"><div class="col-box"><h6>${LABEL[x]} (${t[x]})</h6>` +
    k.filter(s => st(s) === x).map(s => `<div class="card-s ${x}" data-skill="${s}">${s}</div>`).join("") +
    `</div></div>`).join("") + `</div>`;

  renderChat();
}

// 5. GUIDED CHAT (one question at a time)
function renderChat() {
  const box = $("v-chat");
  if (chat === null) {
    box.innerHTML = `<div class="bubble">Hi! Which career do you want to pursue?</div><div class="opts">` +
      Object.keys(careers).map(key => `<button class="opt" data-pick="${key}">${careers[key].name}</button>`).join("") + `</div>`;
  } else if (chat >= skills().length) {
    box.innerHTML = `<div class="bubble">All set! Your roadmap is ready. You are ${stats().pct}% of the way there.</div>
      <div class="opts"><button class="opt" data-restart>Start over</button></div>`;
  } else {
    box.innerHTML = `<div class="bubble">Do you already know <strong>${skills()[chat]}</strong>?</div>
      <div class="opts"><button class="opt" data-ans="done">Yes</button><button class="opt" data-ans="todo">Not yet</button></div>
      <p class="small text-muted mt-3 mb-0">Question ${chat + 1} of ${skills().length}</p>`;
  }
}

// 6. ONE CLICK LISTENER FOR EVERYTHING (event delegation)
document.addEventListener("click", e => {
  const skill = e.target.closest("[data-skill]");
  if (skill) { status[career + "|" + skill.dataset.skill] = NEXT[st(skill.dataset.skill)]; save(); render(); return; }

  const pick = e.target.closest("[data-pick]");
  if (pick) { career = pick.dataset.pick; chat = 0; save(); render(); return; }

  const ans = e.target.closest("[data-ans]");
  if (ans) { status[career + "|" + skills()[chat]] = ans.dataset.ans; chat++; save(); render(); return; }

  if (e.target.closest("[data-restart]")) { chat = null; render(); }
});
// 7. CAREER DROPDOWN (front end only)
for (const key in careers) $("career").innerHTML += `<option value="${key}">${careers[key].name}</option>`;
// 8. CONTACT FORM (front end only)
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your message has been received (demo).");
  e.target.reset();
});



// 9. DARK / LIGHT MODE (hanging bulb)
const bulb = $("bulb");
function setTheme(t) {
  document.documentElement.dataset.theme = t;                 // our own CSS reads this
  document.documentElement.setAttribute("data-bs-theme", t);  // Bootstrap's dark mode reads this
  bulb.firstElementChild.className = "bi " + (t === "dark" ? "bi-lightbulb" : "bi-lightbulb-fill");
  localStorage.setItem("cp_theme", t);
}
setTheme(localStorage.getItem("cp_theme") || "light");
bulb.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

// 10. CERTIFICATE / DEGREE SCANNER
// Words that tell us the education level (highest level first)
const LEVELS = [
  ["PhD", ["phd", "doctorate"]],
  ["Master's degree", ["master", "masters", "msc", "mba", "postgraduate"]],
  ["Bachelor's degree", ["bachelor", "bachelors", "bsc", "bs", "undergraduate"]],
  ["Diploma", ["diploma", "associate"]],
  ["Certificate", ["certificate", "certification", "certified", "course completion"]]
];
// Words that tell us a skill is mentioned
const SKILL_WORDS = {
  "Python basics": ["python"], HTML: ["html"], CSS: ["css"], JavaScript: ["javascript"],
  SQL: ["sql", "mysql", "postgresql"], APIs: ["api", "restful"], Flask: ["flask"],
  React: ["react"], "Node.js": ["node"], Git: ["git", "github"], Excel: ["excel"],
  Statistics: ["statistic"], "Data visualization": ["tableau", "power bi", "visualization"]
};
// true if any word appears as a whole word (\b = word boundary, s? allows a plural)
const has = (text, words) => words.some(w => new RegExp("\\b" + w + "s?\\b").test(text));

// Read text from an image (OCR), a PDF, or a text file
async function readFile(file) {
  if (file.type.startsWith("image/")) {
    const r = await Tesseract.recognize(file, "eng", { logger: m => {
      if (m.status === "recognizing text") $("scanMsg").textContent = "Reading image... " + Math.round(m.progress * 100) + "%";
    }});
    return r.data.text;
  }
  if (file.type === "application/pdf") {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      out += (await page.getTextContent()).items.map(x => x.str).join(" ") + " ";
    }
    return out;
  }
  return file.text();
}

// Suggest the next qualification for the degree path
function nextDegree(level, c) {
  if (level === "PhD") return "You hold the highest degree. Aim for a senior research or industry role.";
  if (level === "Master's degree") return "A PhD (3 to 5 years) only if you want research. Otherwise start working.";
  if (level === "Bachelor's degree") return "Master's degree in " + c.degreeField + " (about 2 years).";
  if (level === "Diploma") return "Bachelor's degree in " + c.degreeField + ". Many universities credit a diploma, saving 1 to 2 years.";
  return "Bachelor's degree in " + c.degreeField + " (about 4 years).";
}

// Analyse the text and show both roadmaps
function scan(text, goal) {
  const t = text.toLowerCase(), c = careers[goal];
  const lv = LEVELS.find(l => has(t, l[1]));
  const level = lv ? lv[0] : null;
  const found = c.skills.filter(s => has(t, SKILL_WORDS[s] || [s.toLowerCase()]));
  const missing = c.skills.filter(s => !found.includes(s));

  // share the result with the Workspace: detected skills become "done"
  career = goal; chat = null;
  found.forEach(s => status[career + "|" + s] = "done");
  save(); render();

  $("scanResult").innerHTML = `
    <h3 class="h4 mb-3">Scan result</h3>
    <div class="row g-3 mb-3">
      <div class="col-12 col-md-4"><div class="stat"><small>Education level found</small><strong>${level || "None found"}</strong></div></div>
      <div class="col-12 col-md-4"><div class="stat"><small>Career goal</small><strong>${c.name}</strong></div></div>
      <div class="col-12 col-md-4"><div class="stat"><small>Skills found</small><strong>${found.length} of ${c.skills.length}</strong></div></div>
    </div>
    <p class="mb-1 fw-semibold">Skills found</p>
    <div class="mb-2">${found.map(s => `<span class="chip ok">${s}</span>`).join("") || "<span class='text-muted small'>None detected</span>"}</div>
    <p class="mb-1 fw-semibold">Skills to develop</p>
    <div class="mb-4">${missing.map(s => `<span class="chip miss">${s}</span>`).join("") || "<span class='text-muted small'>None. You have them all!</span>"}</div>

    <div class="row g-3">
      <div class="col-12 col-md-6"><div class="path">
        <h4 class="h5"><i class="bi bi-mortarboard"></i> Degree path</h4>
        <ol>
          <li><b>Current level:</b> ${level || "No qualification found in the document"}</li>
          <li><b>Next step:</b> ${nextDegree(level, c)}</li>
          <li><b>Coursework to cover:</b> ${missing.join(", ") || "your skills already cover the core subjects"}</li>
          <li><b>Final-year project:</b> ${c.project}</li>
          <li><b>Experience:</b> do at least one internship before graduating</li>
        </ol>
      </div></div>
      <div class="col-12 col-md-6"><div class="path alt">
        <h4 class="h5"><i class="bi bi-lightning-charge"></i> Non-degree path</h4>
        <ol>
          <li><b>Learn:</b> ${missing.length ? missing.join(" → ") + " (about " + missing.length * 3 + " weeks at 3 weeks per skill)" : "you already have every core skill"}</li>
          <li><b>Certify:</b> ${c.cert}</li>
          <li><b>Build:</b> ${c.project}</li>
          <li><b>Show it:</b> publish on GitHub, then apply for internships or freelance work</li>
        </ol>
      </div></div>
    </div>
    <p class="mt-3 mb-0 small text-muted">You can combine both paths. Your detected skills are now marked <b>done</b> in the <a href="#workspace">Workspace</a>.</p>
    <p class="mb-0 small">Want the full picture? <a href="${c.roadmapUrl}" target="_blank" rel="noopener noreferrer">Open the ${c.name} roadmap on roadmap.sh</a>.</p>
    <details class="mt-3"><summary class="small">Text found in your document</summary><pre id="scanText"></pre></details>`;
  $("scanText").textContent = text.trim().slice(0, 800) || "(no text found)";
  $("scanResult").classList.remove("d-none");
}

// Fill the goal dropdown and handle the Scan button


$("scanBtn").addEventListener("click", async () => {
  const file = $("docFile").files[0], pasted = $("docText").value.trim();
  const msg = $("scanMsg"), btn = $("scanBtn");
  if (!file && !pasted) { msg.textContent = "Please upload a file or paste some text first."; return; }
  btn.disabled = true; msg.textContent = "Scanning...";
  try {
    const text = pasted || await readFile(file);
    scan(text, $("scanGoal").value);
    msg.textContent = text.trim() ? "Done!" : "No readable text found. Try a clearer image or paste the text.";
  } catch (err) {
    msg.textContent = "Could not read this file. Try a clearer image or paste the text.";
  }
  btn.disabled = false;
});









// 11. LOAD CAREERS FROM THE API
//const// API = "http://localhost:3000/api";   // change this when the API goes live
const API = "https://career-path-lmtc.onrender.com/api";
async function loadCareers() {
  try {
    const res = await fetch(API + "/careers");
  if (!res.ok) {
    const details = json.details ? json.details.join(" ") : "";
    throw new Error(details || json.error || "Server answered " + res.status);
  }    const json = await res.json();

    // Turn the list into an object keyed by slug, the shape the rest of the file uses
    careers = {};
    json.data.forEach(c => { careers[c.slug] = c; });

    const keys = Object.keys(careers);
    if (!careers[career]) career = keys[0];   // saved choice no longer exists? use the first career

    const options = keys.map(k => `<option value="${k}">${careers[k].name}</option>`).join("");
    $("career").innerHTML = options;
    $("scanGoal").innerHTML = options;
    $("scanGoal").value = career;
        $("career").value = career;
    render();                                  // draw all five views
  } catch (err) {
    $("v-trail").innerHTML = `<div class="alert alert-warning">
      Could not load careers from the server (${err.message}).
      Check that the API is running at ${API}.</div>`;
  }
}


// 12. CAREER DROPDOWN: one handler for both dropdowns (workspace and scanner)
document.addEventListener("change", e => {
  if (e.target.id !== "career") return;
  career = e.target.value;
  chat = null;
  save();
  render();
});


// 13. ACCOUNTS (Part 2): log in, register, sync progress, dashboard row
const TOKEN_KEY = "cp_token";
const USER_KEY = "cp_user";
let token = localStorage.getItem(TOKEN_KEY);
let me = JSON.parse(localStorage.getItem(USER_KEY) || "null");

// Escapes text before it goes into HTML, so a name cannot inject code
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function setSession(newToken, user) {
  token = newToken;
  me = user;
  localStorage.setItem(TOKEN_KEY, newToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  token = null;
  me = null;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// Calls the API. Adds the login token when we have one. Throws an Error with the server's message on failure.
async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(API + path, { ...options, headers });
  const json = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {          // token expired: go back to guest mode
    clearSession();
    render();
  }
  if (!res.ok) throw new Error(json.error || (json.details && json.details[0]) || "Server answered " + res.status);
  return json;
}

// Browser progress as { skill: status }, only the skills the guest changed
function localProgressMap() {
  const map = {};
  for (const key in status) {
    const skill = key.split("|")[1];
    if (status[key] !== "todo") map[skill] = status[key];
  }
  return map;
}

// Copies the server's progress into the page, for every career that uses those skills
function applyServerProgress(serverMap) {
  for (const slug in careers) {
    careers[slug].skills.forEach(skill => {
      if (serverMap[skill]) status[slug + "|" + skill] = serverMap[skill];
    });
  }
  baseSave();   // save only to the browser here, so we do not send the same data straight back
}

// Sends the current career's progress to the server (only when signed in)
async function pushProgress() {
  if (!token || !careers[career]) return;
  const statuses = {};
  skills().forEach(s => { statuses[s] = st(s); });
  try {
    await api("/progress/sync", { method: "POST", body: JSON.stringify({ statuses }) });
  } catch (err) {
    console.warn("Progress not saved to the server:", err.message);
  }
}

// Runs when the page loads: if a token is saved, check it and load the account's progress
async function loadAccount() {
  if (!token) return;
  try {
    const { user } = await api("/auth/me");
    setSession(token, user);
    const { data } = await api("/progress");
    applyServerProgress(data);
    render();
  } catch (err) {
    console.warn("Could not load account:", err.message);
  }
}

// Runs after a successful login or register: send the guest's progress, then load the account's progress
async function afterAuth(newToken, user) {
  setSession(newToken, user);
  try {
    const guest = localProgressMap();
    if (Object.keys(guest).length > 0) {
      await api("/progress/sync", { method: "POST", body: JSON.stringify({ statuses: guest }) });
    }
    const { data } = await api("/progress");
    applyServerProgress(data);
  } catch (err) {
    console.warn("Progress sync problem:", err.message);
  }
  render();
}

// Keep the original save() under another name, then add the server sync to save()
const baseSave = save;
save = function () {
  baseSave();      // saves to the browser, as before
  pushProgress();  // and to the server when signed in
};

// Keep the original render() under another name, then add the account row to the Dashboard
const baseRender = render;
render = function () {
  baseRender();
  const row = document.createElement("div");
  row.className = "account-row mt-3";
  row.innerHTML = me
    ? `Signed in as <strong>${esc(me.name)}</strong>. Progress is saved to your account. <button class="btn btn-link btn-sm p-0" id="logoutBtn">Log out</button>`
    : `Guest mode: progress is saved in this browser only. <button class="btn btn-link btn-sm p-0" data-bs-toggle="modal" data-bs-target="#authModal">Log in or create an account</button>`;
  $("v-dash").appendChild(row);
};

// Popup: log in
const authModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("authModal"));
function showAuthError(msg) { $("authError").textContent = msg; $("authError").classList.remove("d-none"); }
function clearAuthError() { $("authError").classList.add("d-none"); }

$("authForm").addEventListener("submit", async e => {
  e.preventDefault();                       // stops the page reloading
  clearAuthError();
  try {
    const res = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: $("authEmail").value.trim(), password: $("authPassword").value })
    });
    await afterAuth(res.token, res.user);
    authModal.hide();
  } catch (err) {
    showAuthError(err.message);
  }
});

// Popup: create account (first click shows the Name box, second click creates the account)
$("registerBtn").addEventListener("click", async () => {
  clearAuthError();
  if ($("nameRow").classList.contains("d-none")) {
    $("nameRow").classList.remove("d-none");
    $("authName").focus();
    return;
  }
  const name = $("authName").value.trim();
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  if (!name || !email || password.length < 8) {
    return showAuthError("Please enter your name, email, and a password of at least 8 characters.");
  }
  try {
    const res = await api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
    await afterAuth(res.token, res.user);
    authModal.hide();
  } catch (err) {
    showAuthError(err.message);
  }
});

// Log out button on the Dashboard row
document.addEventListener("click", e => {
  if (e.target.id === "logoutBtn") {
    clearSession();
    render();
  }
});

// Start: load the careers first, then check the account
loadCareers().then(loadAccount);