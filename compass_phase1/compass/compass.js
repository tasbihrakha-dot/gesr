/* إدارة واجهة بوصلتي - المرحلة الأولى */
(function () {
  "use strict";
  const islands = window.COMPASS_ISLANDS || [];
  const panel = document.getElementById("islandPanel");
  const title = document.getElementById("panelTitle");
  const kicker = document.getElementById("panelKicker");
  const description = document.getElementById("panelDescription");
  const status = document.getElementById("panelStatus");
  const action = document.getElementById("panelAction");
  const guide = document.getElementById("guideMessage");
  const progress = document.getElementById("worldProgress");
  const loading = document.getElementById("loadingMessage");
  let selected = null;

  const progressKey = "gesrCompassPhase1";
  function readProgress() {
    try {
      const data = JSON.parse(localStorage.getItem(progressKey) || "{}");
      return data && typeof data === "object" ? data : {};
    } catch (error) { return {}; }
  }
  const saved = readProgress();

  // أول جزيرة متاحة. بقية الجزر ستُفتح لاحقًا بناءً على بيانات جسر وخطة الطالب.
  islands.forEach((island, index) => {
    if (index === 0) island.unlocked = true;
    if (saved.discovered && saved.discovered.includes(island.id)) island.unlocked = true;
  });

  function updateProgress() {
    const completed = Array.isArray(saved.completed) ? saved.completed.length : 0;
    if (progress) progress.textContent = completed + " / 6 مناطق مكتملة";
  }
  updateProgress();

  function openIsland(id) {
    const island = islands.find(item => item.id === id);
    if (!island || !panel) return;
    selected = island;
    kicker.textContent = island.english;
    title.textContent = island.name;
    description.textContent = island.description;
    status.textContent = island.unlocked ? "متاحة للاستكشاف" : "لم تُكتشف بعد";
    action.disabled = !island.unlocked;
    action.textContent = island.unlocked ? "استكشف الجزيرة ←" : "ستُفتح مع تقدمك";
    panel.classList.add("visible");
    guide.textContent = island.unlocked ? island.message : "لسه الجزيرة دي مستنياكي. كمّلي خطواتك علشان تكتشفيها.";
    if (island.unlocked && window.CompassWorld) {
      window.CompassWorld.travelTo(id);
    }
  }

  if (window.CompassWorld) {
    window.CompassWorld.onIslandClick(openIsland);
  }
  if (loading) loading.style.display = "none";

  action.addEventListener("click", () => {
    if (!selected || !selected.unlocked) return;
    guide.textContent = selected.message + " (تفاصيل الجزيرة هتتضاف في المرحلة التالية.)";
  });
  document.getElementById("closePanel").addEventListener("click", () => {
    panel.classList.remove("visible");
    if (window.CompassWorld) window.CompassWorld.returnToMap();
  });

  // إظهار لوحة البداية تلقائيًا دون نقل الكاميرا.
  const start = islands.find(item => item.id === "identity");
  if (start) {
    selected = start;
    kicker.textContent = start.english;
    title.textContent = start.name;
    description.textContent = start.description;
    status.textContent = "مفتوحة للاستكشاف";
    action.disabled = false;
    panel.classList.add("visible");
  }
})();
