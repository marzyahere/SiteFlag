# SiteFlag

A browser extension that shows the approximate IP location of the website you are visiting, with a country flag and network provider. Tested in Chrome and Brave.

## How it works

1. The extension reads the domain of the current tab.
2. It sends the domain to the SiteFlag server, hosted on Render.
3. The server finds the IP address with a DNS lookup.
4. It asks IPinfo for the country and provider. If that fails, it uses country.is for the country only.
5. The extension shows the result and a flag.

## Tech used

JavaScript, HTML, CSS, Browser Extension (Manifest V3), Node.js, Express, [IPinfo Lite](https://ipinfo.io), [country.is](https://country.is), [flagcdn](https://flagcdn.com), Render

## How to use

You need Chrome or Brave. You do not need to run a server.

1. Download the project: `git clone https://github.com/marzyahere/SiteFlag.git`
2. Open `chrome://extensions` (or `brave://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the `extension` folder.
5. Open a website and click the SiteFlag icon.

The free server sleeps when idle, so the first lookup can take about a minute. If it fails, try again.

## Privacy

The extension looks up every website page you load, to update the toolbar flag. It sends the domain name (not the full address) to the SiteFlag server. The server sends the IP address to IPinfo or country.is. Flag images load from flagcdn.

## Limitations

- The location is approximate. It is not the company's country.
- The DNS lookup runs on the server, so the IP may differ from the one your browser uses.
- Sites behind a CDN can show different locations.
- The server allows 30 lookups per minute, shared by all users.

## Credits

IP address data is powered by [IPinfo](https://ipinfo.io).