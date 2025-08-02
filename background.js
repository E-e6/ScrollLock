let dailyLimit = 20; // in minutes

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ siteTime: 0 });
  chrome.alarms.create("tick", { periodInMinutes: 1 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "tick") {
    chrome.storage.sync.get(["siteTime", "dailyLimit"], (data) => {
      let current = data.siteTime || 0;
      let limit = data.dailyLimit || dailyLimit;
      chrome.storage.sync.set({ siteTime: current + 1 });

      if (current + 1 >= limit) {
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach((tab) => {
            if (
              tab.url.includes("instagram.com") ||
              tab.url.includes("tiktok.com")
            ) {
              chrome.tabs.update(tab.id, {
                url: chrome.runtime.getURL("journal.html"),
              });
            }
          });
        });
      }
    });
  }
});