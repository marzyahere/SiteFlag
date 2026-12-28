const cache = new Map();

async function updateIcon(tabId, address) {
  try {
    const url = new URL(address);
    if (url.protocol !== "http:" && url.protocol !== "https:") return;

    let code = cache.get(url.hostname);
    if (!code) {
      const response = await fetch(
        `https://siteflag.onrender.com/lookup?domain=${encodeURIComponent(url.hostname)}`
      );
      const data = await response.json();
      code = data.countryCode;
      if (!code) return;
      cache.set(url.hostname, code);
    }

    const image = await fetch(`https://flagcdn.com/w80/${code.toLowerCase()}.png`);
    const flag = await createImageBitmap(await image.blob());

    const canvas = new OffscreenCanvas(128, 128);
    const context = canvas.getContext("2d");
    const height = (128 * flag.height) / flag.width;
    context.drawImage(flag, 0, (128 - height) / 2, 128, height);

    const tab = await chrome.tabs.get(tabId);
    if (tab.url !== address) return;

    await chrome.action.setIcon({
      tabId: tabId,
      imageData: context.getImageData(0, 0, 128, 128),
    });
  } catch (error) {
    console.log(error.message);
  }
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    updateIcon(tabId, tab.url);
  }
});