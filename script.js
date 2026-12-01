const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const intro = document.querySelector(".build-intro");
const introUi = document.querySelector(".intro-ui");
const cursorOne = document.querySelector(".builder-cursor-one");
const cursorTwo = document.querySelector(".builder-cursor-two");
const codeLines = document.querySelectorAll(".code-line");
const buildStatusText = document.querySelector(".build-status-text");
const buildPercent = document.querySelector(".build-status b");

if (intro) {
  const crew = document.querySelector(".cursor-crew");
  const taskList = document.querySelector(".crew-task-list");
  const colors = ["#eb5b38", "#6e8ce7", "#cddc4f", "#dc7ba7", "#65bfa5", "#d89d55", "#a58bd6", "#56a6d6", "#da7777", "#91b85b"];
  const members = ["Alex", "Mia", "Theo", "Lena", "Sam", "Noa", "Ivo", "Jude", "Remy", "Zoe"];
  const cursors = [];

  members.forEach((name, index) => {
    const cursor = document.createElement("div");
    cursor.className = "builder-cursor";
    cursor.style.setProperty("--cursor", colors[index]);
    cursor.style.left = `${8 + (index * 9) % 78}%`;
    cursor.style.top = `${12 + (index * 17) % 70}%`;
    cursor.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 2l16 11-8 2-4 7z"/></svg><span>${name}</span>`;
    crew.appendChild(cursor);
    cursors.push(cursor);
  });

  const tasks = [
    { name: "Alex", task: "set page canvas", pos: ["31%", "18%"], action: () => introUi.classList.add("visible") },
    { name: "Mia", task: "build navigation", pos: ["62%", "19%"], action: () => introUi.classList.add("nav-ready") },
    { name: "Theo", task: "type hero heading", pos: ["43%", "36%"], action: () => introUi.classList.add("title-ready") },
    { name: "Lena", task: "write introduction", pos: ["34%", "66%"], action: () => introUi.classList.add("copy-ready") },
    { name: "Sam", task: "place featured work", pos: ["69%", "54%"], action: () => introUi.classList.add("project-ready") },
    { name: "Noa", task: "create project grid", pos: ["76%", "68%"], action: () => codeLines[0].classList.add("drawn") },
    { name: "Ivo", task: "add motion states", pos: ["51%", "47%"], action: () => codeLines[1].classList.add("drawn") },
    { name: "Jude", task: "set typography", pos: ["25%", "42%"], action: () => document.querySelector(".intro-title").classList.add("is-typed") },
    { name: "Remy", task: "make it responsive", pos: ["58%", "76%"], action: () => { introUi.style.transform = "scale(.985)"; } },
    { name: "Zoe", task: "quality check + publish", pos: ["73%", "24%"], action: () => { buildStatusText.textContent = "publishing portfolio"; } }
  ];

  tasks.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "crew-task";
    row.innerHTML = `<i></i><span>${item.name} — ${item.task}</span>`;
    taskList.appendChild(row);
  });

  let activeStage = -1;

  function updateBuildStage() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    const stageIndex = Math.min(tasks.length - 1, Math.floor(progress * tasks.length));

    buildPercent.textContent = `${Math.round(progress * 100)}%`;

    document.querySelectorAll(".selection").forEach((selection) => selection.classList.remove("visible"));
    if (stageIndex === 0) document.querySelector(".selection-nav")?.classList.add("visible");
    if (stageIndex >= 1) document.querySelector(".selection-title")?.classList.add("visible");
    if (stageIndex >= 2) document.querySelector(".selection-copy")?.classList.add("visible");
    if (stageIndex >= 3) document.querySelector(".selection-project")?.classList.add("visible");
    if (stageIndex >= 7) document.querySelector(".selection-contact")?.classList.add("visible");

    tasks.forEach((item, index) => {
      const cursor = cursors[index];
      const row = taskList.children[index];
      const angle = (index / tasks.length) * Math.PI * 2 + progress * 4;
      const baseX = 28 + Math.cos(angle) * (18 + index % 3 * 4);
      const baseY = 32 + Math.sin(angle) * 24;
      const targetX = index <= stageIndex ? parseFloat(item.pos[0]) : baseX;
      const targetY = index <= stageIndex ? parseFloat(item.pos[1]) : baseY;
      cursor.style.left = `${targetX}%`;
      cursor.style.top = `${targetY}%`;
      cursor.classList.toggle("clicking", index === stageIndex);

      row.classList.toggle("done", index < stageIndex);
      row.classList.toggle("active", index === stageIndex);
    });

    if (stageIndex !== activeStage) {
      activeStage = stageIndex;
      const item = tasks[stageIndex];
      buildStatusText.textContent = `${item.name}: ${item.task}`;
      item.action();

      if (stageIndex === 0) introUi.classList.add("visible", "nav-ready");
      if (stageIndex === 2) introUi.classList.add("title-ready");
      if (stageIndex === 3) introUi.classList.add("copy-ready");
      if (stageIndex === 4) introUi.classList.add("project-ready");
      if (stageIndex >= 8) codeLines.forEach((line) => line.classList.add("drawn"));
    }

    if (progress > 0.42) intro.classList.add("finished");
    else intro.classList.remove("finished");
  }

  updateBuildStage();
  window.addEventListener("scroll", updateBuildStage, { passive: true });
  window.addEventListener("resize", updateBuildStage);
}

const pageCursorCrew = document.querySelector(".page-builder-cursors");
const pageSelections = document.querySelector(".page-selections");

if (pageCursorCrew) {
  const names = ["Alex", "Mia", "Theo", "Lena", "Sam", "Zoe"];
  const colors = ["#eb5b38", "#6e8ce7", "#cddc4f", "#dc7ba7", "#65bfa5", "#d89d55"];
  const cursors = [];

  names.forEach((name, index) => {
    const cursor = document.createElement("div");
    cursor.className = "page-builder-cursor";
    cursor.style.setProperty("--cursor", colors[index]);
    cursor.style.left = `${12 + index * 13}%`;
    cursor.style.top = `${18 + (index % 3) * 22}%`;
    cursor.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 2l16 11-8 2-4 7z"/></svg><span>${name}</span>`;
    pageCursorCrew.appendChild(cursor);
    cursors.push(cursor);
  });

  function updatePageBuild() {
    const progress = window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (window.scrollY > 70) pageCursorCrew.classList.add("visible");
    else pageCursorCrew.classList.remove("visible");

    cursors.forEach((cursor, index) => {
      const x = 12 + progress * 70 + Math.sin(progress * 12 + index) * 7;
      const y = 24 + ((index * 19 + progress * 130) % 58);
      cursor.style.left = `${Math.max(3, Math.min(92, x))}%`;
      cursor.style.top = `${Math.max(12, Math.min(82, y))}%`;
    });

    const hero = document.querySelector(".hero").getBoundingClientRect();
    const work = document.querySelector(".work").getBoundingClientRect();
    const contact = document.querySelector(".contact").getBoundingClientRect();
    const heroSelection = document.querySelector(".hero-selection");
    const workSelection = document.querySelector(".work-selection");
    const contactSelection = document.querySelector(".contact-selection");

    [heroSelection, workSelection, contactSelection].forEach((selection) => selection.classList.remove("visible"));

    if (hero.bottom > 0 && hero.top < innerHeight) {
      heroSelection.style.left = "4%";
      heroSelection.style.top = "20%";
      heroSelection.style.width = "92%";
      heroSelection.style.height = "58%";
      heroSelection.classList.add("visible");
    } else if (work.bottom > 0 && work.top < innerHeight) {
      workSelection.style.left = "3%";
      workSelection.style.top = "12%";
      workSelection.style.width = "94%";
      workSelection.style.height = "72%";
      workSelection.classList.add("visible");
    } else if (contact.bottom > 0 && contact.top < innerHeight) {
      contactSelection.style.left = "3%";
      contactSelection.style.top = "18%";
      contactSelection.style.width = "94%";
      contactSelection.style.height = "68%";
      contactSelection.classList.add("visible");
    }
  }

  window.addEventListener("scroll", updatePageBuild, { passive: true });
  window.addEventListener("resize", updatePageBuild);
  updatePageBuild();
}

const canvas = document.querySelector(".canvas");
const cursorA = document.querySelector(".cursor-a");
const cursorB = document.querySelector(".cursor-b");
const stage = document.querySelector(".build-stage");

if (canvas && cursorA && cursorB) {
  let targetX = 42;
  let targetY = 48;
  let cursorAX = 42;
  let cursorAY = 48;

  canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width) * 100;
    targetY = ((event.clientY - rect.top) / rect.height) * 100;
  });

  window.addEventListener("scroll", () => {
    const rect = stage.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
    targetX = 42 + progress * 24;
    targetY = 48 - progress * 15;
  }, { passive: true });

  function animateCursors() {
    cursorAX += (targetX - cursorAX) * 0.08;
    cursorAY += (targetY - cursorAY) * 0.08;
    cursorA.style.left = `${cursorAX}%`;
    cursorA.style.top = `${cursorAY}%`;

    const scroll = window.scrollY;
    const time = performance.now() * 0.001;
    cursorB.style.right = `${18 + Math.sin(time * 0.9) * 4}%`;
    cursorB.style.bottom = `${31 + Math.cos(time * 0.7) * 5 + Math.min(scroll / 20, 12)}%`;
    requestAnimationFrame(animateCursors);
  }
  animateCursors();
}
