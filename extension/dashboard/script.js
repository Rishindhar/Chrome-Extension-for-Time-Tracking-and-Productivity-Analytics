document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("timeList");

  chrome.storage.local.get("timeData", (result) => {
    const data = result.timeData || {};
    const sortedSites = Object.entries(data)
      .filter(([site, ms]) => ms > 0)
      .sort((a, b) => b[1] - a[1]);

    if (sortedSites.length === 0) {
      list.innerHTML = "<li>No browsing activity recorded yet.</li>";
      return;
    }

    const maxTime = sortedSites[0][1];

    sortedSites.forEach(([site, ms]) => {
      const seconds = Math.floor(ms / 1000);
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;

      const percent = (ms / maxTime) * 100;
      const category = getCategory(site);

      const li = document.createElement("li");

      li.innerHTML = `
        <div class="site-header">
          <span>${site}</span>
          <span>${minutes}m ${remainingSeconds}s</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${category}" style="width:${percent}%"></div>
        </div>
      `;

      list.appendChild(li);
    });
  });

  loadWeeklyReport();
});

function getCategory(site) {
  if (site.includes("chatgpt") || site.includes("leetcode") || site.includes("github"))
    return "productive";
  if (site.includes("youtube") || site.includes("instagram") || site.includes("facebook") || site.includes("hotstar"))
    return "unproductive";
  return "neutral";
}

async function loadWeeklyReport() {
  const res = await fetch("http://localhost:5000/weekly-report");
  const data = await res.json();

  let productive = 0;
  let unproductive = 0;

  data.forEach(item => {
    if (item._id === "productive") productive = item.totalTime;
    if (item._id === "unproductive") unproductive = item.totalTime;
  });

  const total = productive + unproductive;
  const score = total ? ((productive / total) * 100).toFixed(1) : 0;

  document.getElementById("productiveTime").innerText =
    "Productive Time: " + formatTime(productive);

  document.getElementById("unproductiveTime").innerText =
    "Unproductive Time: " + formatTime(unproductive);

  document.getElementById("score").innerHTML =
    `Productivity Score: <span class="score">${score}%</span>`;
}

function formatTime(ms) {
  const hrs = Math.floor(ms / (1000 * 60 * 60));
  const mins = Math.floor((ms / (1000 * 60)) % 60);
  return `${hrs}h ${mins}m`;
}
