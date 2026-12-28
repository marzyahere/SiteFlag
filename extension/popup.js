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

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        domainText.textContent = "Not a website";
        return;
    }

    const locationText = document.getElementById("location");
    domainText.textContent = url.hostname;
    locationText.textContent = "Looking up...";

    try {
        const response = await fetch(
            `https://siteflag.onrender.com/lookup?domain=${encodeURIComponent(url.hostname)}`
        );
        const data = await response.json();

        if (!response.ok) {
            locationText.textContent = data.error;
            return;
        }

        locationText.textContent = data.countryCode
            ? `${data.country} (${data.countryCode})`
            : data.country;
        document.getElementById("ip").textContent = `IP: ${data.ip}`;
        document.getElementById("provider").textContent = `Provider: ${data.provider}`;

        if (data.countryCode) {
            const flag = document.getElementById("flag");
            flag.src = `https://flagcdn.com/w80/${data.countryCode.toLowerCase()}.png`;
            flag.alt = `Flag of ${data.country}`;
            flag.hidden = false;
        }
    } catch (error) {
        locationText.textContent = "Cannot reach the server";
    }
}

showLocation();