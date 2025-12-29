chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "amazon-shortlink",
    title: "🔗 Amazon-Shortlink kopieren",
    contexts: ["link"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  chrome.tabs.sendMessage(tab.id, {
    type: "COPY_SHORTLINK",
    url: info.linkUrl
  });
});
