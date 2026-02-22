let activeTab = null;
let startTime = null;

function getCategory(site) {
  if (site.includes("chatgpt") || site.includes("leetcode") || site.includes("github"))
    return "productive";
  if (site.includes("youtube") || site.includes("instagram") || site.includes("facebook"))
    return "unproductive";
  return "neutral";
}

function saveTime() {
  if (!activeTab || !startTime) return;

  const timeSpent = Date.now() - startTime;
  const site = activeTab;
  const category = getCategory(site);

  fetch("http://localhost:5000/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ site, timeSpent, category })
  });

  startTime = Date.now();
}

chrome.tabs.onActivated.addListener(async (info) => {
  saveTime();
  const tab = await chrome.tabs.get(info.tabId);
  if (tab.url && tab.url.startsWith("http")) {
    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete" && tab.url.startsWith("http")) {
    saveTime();
    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
  }
});

setInterval(saveTime, 5000);
