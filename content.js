function extractASIN(url) {
  const match = url?.match(/\/dp\/([A-Z0-9]{10})/);
  return match ? match[1] : null;
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== "COPY_SHORTLINK") return;

  const asin = extractASIN(msg.url);
  if (!asin) return;

  const shortLink = `https://www.amazon.de/dp/${asin}`;
  navigator.clipboard.writeText(shortLink);
});
