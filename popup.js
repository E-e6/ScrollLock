document.getElementById("save").addEventListener("click", () => {
  const limit = parseInt(document.getElementById("limit").value);
  if (!isNaN(limit) && limit > 0) {
    chrome.storage.sync.set({ siteTime: 0, dailyLimit: limit });
    alert("Daily limit saved!");
  } else {
    alert("Please enter a valid number.");
  }
});