# SiteFlag

A Chrome extension with a Node.js and Express backend. It shows the approximate IP location of the current website, with a flag, IP address and provider. The toolbar icon also changes to the country's flag.

## Tech used
HTML, CSS, JavaScript, Node.js, Express, [ipwho.is](https://ipwho.is) API, [country.is](https://country.is) API (backup), [flagcdn](https://flagcdn.com) flags

## How to run

You need [Node.js](https://nodejs.org) 18 or newer, Git, and Chrome or Brave.

1. Clone the project:
   ```
   git clone https://github.com/marzyahere/country-extension.git
   ```
2. Install and start the server:
   ```
   cd country-extension/server
   npm install
   node index.js
   ```
3. Open `chrome://extensions` (or `brave://extensions`).
4. Turn on **Developer mode**.
5. Click **Load unpacked** and select the `extension` folder.
6. Open a website and click the extension icon.

Keep the server running while you use it.

## Privacy
- While the extension is on, it checks websites automatically when they load, even if you don't click the icon.
- The website's domain goes to your local server.
- The server sends the website's IP address to ipwho.is, or to country.is if that fails.
- Flag images are loaded from flagcdn.com.

## Limitations
- The location is approximate. It is not the company's country.
- Some sites use a CDN, so results can vary or show "Unknown".
- The provider shows "Unknown" when the backup API is used.
- The server does its own DNS lookup, so the IP may differ from the browser's.