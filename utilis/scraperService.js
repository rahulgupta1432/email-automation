const puppeteer = require("puppeteer");
const BASE_URL = "https://www.itfshipbesure.org/recruitment-agent-directory?field_listed=green&page=";
const Itf = require("../model/itfModel");

// exports.scrapePage = async function(page) {
//   const browser = await puppeteer.launch({ headless: true });
//   const tab = await browser.newPage();
//   await tab.goto(BASE_URL + page, { waitUntil: "networkidle2", timeout: 0 });

//   const agents = await tab.evaluate(() => {
//     return Array.from(document.querySelectorAll(".manning-agent")).map(agent => {
//     const companyName = agent.querySelector(".manning-agent__company-name .field--item")?.innerText.trim() || "";
//       const licenceNo = agent.querySelector(".field--name-field-licence-number .field--item")?.innerText.trim() || "";
//       const email = agent.querySelector(".field--name-field-email .field--item a")?.innerText.trim() || "";
//       const telephone = agent.querySelector(".field--name-field-telephone .field--item a")?.innerText.trim() || "";
//       const website = agent.querySelector(".field--name-field-website .field--item a")?.href || "";
//       return { companyName, licenceNo, email, telephone, website };
//     });
//   });

//   await browser.close();
//   return agents;
// };


// // exports.getTotalPages = async function () {
// //   const browser = await puppeteer.launch({ headless: true });
// //   const tab = await browser.newPage();
// //   await tab.goto(BASE_URL + 0, { waitUntil: "networkidle2", timeout: 0 });

// //   const totalPages = await tab.evaluate(() => {
// //     const pageLinks = Array.from(document.querySelectorAll(".pager__item a"))
// //       .map(a => parseInt(a.textContent.trim()))
// //       .filter(n => !isNaN(n));
// //     return Math.max(...pageLinks) || 1;
// //   });

// //   await browser.close();
// //   return totalPages;
// // };




exports.scrapeAllAgents = async function () {
  const browser = await puppeteer.launch({ headless: true });
  const tab = await browser.newPage();
  await tab.goto(BASE_URL + 0, { waitUntil: "networkidle2", timeout: 0 });

  let allAgents = [];
  let page = 0;
  let hasNext = true;

  while (hasNext) {
    console.log(`Scraping page: ${page + 1}`);

    // Scrape agents on current page
    const agents = await tab.evaluate(() => {
      return Array.from(document.querySelectorAll(".manning-agent")).map(agent => {
        const email = agent.querySelector(".field--name-field-email .field--item a")?.innerText.trim() || "";
        const companyName = agent.querySelector(".manning-agent__company-name .field--item")?.innerText.trim() || "";
        const licenceNo = agent.querySelector(".field--name-field-licence-number .field--item")?.innerText.trim() || "";
        const telephone = agent.querySelector(".field--name-field-telephone .field--item a")?.innerText.trim() || "";
        const website = agent.querySelector(".field--name-field-website .field--item a")?.href || "";
        const type = "ITF"; // Add type field with value "ITF"
        const createdAt = new Date().toISOString(); // Add createdAt field with current date and time
        const updatedAt = new Date().toISOString(); // Add updatedAt field with current date and time

        return { email, companyName, licenceNo, telephone, website, type, createdAt, updatedAt };
      });
    });

    // Save to MongoDB
    for (let i = 0; i < agents.length; i++) {
      const data = agents[i];
      if (data.email) {
        await Itf.updateOne({ email: data.email }, { $set: data }, { upsert: true });
      }
    }

    allAgents.push(...agents);

    // Check if Next button exists
    hasNext = await tab.evaluate(() => !!document.querySelector(".pager__item--next a"));
    if (hasNext) {
      await Promise.all([
        tab.click(".pager__item--next a"),
        tab.waitForNavigation({ waitUntil: "networkidle2", timeout: 0 })
      ]);
      page++;
    }
  }

  await browser.close();
  return allAgents;
};
