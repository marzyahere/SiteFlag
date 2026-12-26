# Country Extension

A Chrome extension with a Node.js and Express backend. It shows the approximate IP location of the current website, with a flag and IP address.

## Tech used
HTML, CSS, JavaScript, Node.js, Express, [country.is](https://country.is) API, [flagcdn](https://flagcdn.com) flags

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

## Limitations
- The location is approximate. It is not the company's country.
- Some sites use a CDN, so results can vary or show "Unknown".
- The server does its own DNS lookup, so the IP may differ from the browser's.