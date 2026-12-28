const express = require("express");
const dns = require("dns").promises;
const { BlockList } = require("net");

const app = express();
const PORT = process.env.PORT || 8000;
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

const privateIps = new BlockList();
privateIps.addSubnet("0.0.0.0", 8);
privateIps.addSubnet("10.0.0.0", 8);
privateIps.addSubnet("100.64.0.0", 10);
privateIps.addSubnet("127.0.0.0", 8);
privateIps.addSubnet("169.254.0.0", 16);
privateIps.addSubnet("172.16.0.0", 12);
privateIps.addSubnet("192.168.0.0", 16);

let requestCount = 0;
setInterval(() => (requestCount = 0), 60 * 1000);

async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`API status ${response.status}`);
  }
  return response.json();
}

async function useIpwho(ip) {
  const data = await getJson(`https://ipwho.is/${ip}`);
  if (!data.success) {
    throw new Error(data.message);
  }
  return {
    countryCode: data.country_code || null,
    country: data.country || "Unknown",
    provider: data.connection?.isp || "Unknown",
  };
}

async function useCountryIs(ip) {
  let data = {};
  try {
    data = await getJson(`https://api.country.is/${ip}`);
  } catch (error) {
    if (error.message !== "API status 404") throw error;
  }
  return {
    countryCode: data.country || null,
    country: data.country ? countryNames.of(data.country) : "Unknown",
    provider: "Unknown",
  };
}

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/lookup", async (req, res) => {
  requestCount++;
  if (requestCount > 30) {
    return res.status(429).json({ error: "Too many requests. Try again soon." });
  }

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

  if (privateIps.check(ip)) {
    return res.status(400).json({ error: "Private address" });
  }

  try {
    let info;
    try {
      info = await useIpwho(ip);
    } catch (error) {
      console.log("ipwho.is failed:", error.message);
      info = await useCountryIs(ip);
    }
    res.json({ domain: domain, ip: ip, ...info });
  } catch (error) {
    console.log(domain, ip, error.message);
    res.status(502).json({ error: "Could not find the country" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});