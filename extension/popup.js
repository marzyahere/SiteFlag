async function showLocation() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const domainText = document.getElementById("domain");

    let url;
    try {
        url = new URL(tab.url);
    } catch (error) {
        domainText.textContent = "Not a website";
        return;
    }
    const locationText = document.getElementById("location");
    const ipText = document.getElementById("ip");

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        domainText.textContent = "Not a website";
        return;
    }

    domainText.textContent = url.hostname;
    locationText.textContent = "Looking up...";

    try {
        const response = await fetch(
            `http://localhost:8000/lookup?domain=${encodeURIComponent(url.hostname)}`
        );
        const data = await response.json();

        if (!response.ok) {
            locationText.textContent = data.error;
            return;
        }

        locationText.textContent = `IP location (approx.): ${data.country}`;
        ipText.textContent = `IP: ${data.ip}`;
        if (data.countryCode) {
            const flag = document.getElementById("flag");
            flag.src = `https://flagcdn.com/w40/${data.countryCode.toLowerCase()}.png`;
            flag.alt = `Flag of ${data.country}`;
            flag.hidden = false;
        }
    }
    catch (error) {
        locationText.textContent = "Cannot reach the server";
    }
}

showLocation();