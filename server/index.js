const express = require("express");
const dns = require("dns").promises;

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

const app = express();
const PORT = 8000;

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/lookup", async (req, res) => {
  const domain = req.query.domain;

  if (!domain) {
    return res.status(400).json({ error: "Please send a domain" });
  }

  let ip;
  try {
    const result = await dns.lookup(domain, { family: 4 });
    ip = result.address;
  } catch (error) {
    return res.status(404).json({ error: "Domain not found" });
  }

  try {
    const response = await fetch(`https://api.country.is/${ip}`);
    if (response.status === 404) {
      return res.json({
        domain: domain,
        ip: ip,
        countryCode: null,
        country: "Unknown",
      });
    }
    if (!response.ok) {
      throw new Error(`API status ${response.status}`);
    }
    const data = await response.json();
    res.json({
      domain: domain,
      ip: ip,
      countryCode: data.country,
      country: data.country ? countryNames.of(data.country) : "Unknown",
    });
  }
  catch (error) {
    console.log(domain, ip, error.message);
    res.status(502).json({ error: "Could not find the country" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});