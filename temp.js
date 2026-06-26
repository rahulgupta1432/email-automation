const axios = require("axios");
// const puppeteer = require("puppeteer");
const cheerio = require("cheerio");
const Rpsl = require("./model/RpslModel");

const URL = "http://220.156.189.33/esamudraUI/rpslSummaryList.do?method=summaryDetailsOfRPSL";

async function scrapeRPSL() {
    try {
        console.log("Starting RPSL data scrape...");
        const { data } = await axios.get(URL, {
            headers: {
                "User-Agent": "Mozilla/5.0",
                "Accept-Encoding": "identity"   // 🔑 no compression
            },
            decompress: false, 
            insecureHTTPParser: true
        });

        console.log("Scraping RPSL data from the website...");
        const $ = cheerio.load(data);
            // console.log($("table").text().slice(0, 1000)); // test print
        let results = [];

        $("table tr").each((i, el) => {
            const tds = $(el).find("td");
            if (tds.length > 0) {
                const row = {
                    srNo: $(tds[0]).text().trim(),
                    name: $(tds[1]).text().trim(),
                    licenseNo: $(tds[2]).text().trim(),
                    issueDate: $(tds[3]).text().trim(),
                    expiryDate: $(tds[4]).text().trim(),
                    address: $(tds[5]).text().trim(),
                    district: $(tds[6]).text().trim(),
                    city: $(tds[7]).text().trim(),
                    state: $(tds[8]).text().trim(),
                    phone: $(tds[9]).text().trim(),
                    fax: $(tds[10]).text().trim(),
                    email: $(tds[11]).text().trim(),
                    status: $(tds[12]).text().trim(),
                };
                if (row.status.toLowerCase() === "valid") {
                    results.push(row);
                }
            }
        });
        console.log(`Scraped ${results.length} valid entries.`);
        await Rpsl.deleteMany({});
        console.log("Cleared existing RPSL data in the database.");
        await Rpsl.insertMany(results);
        console.log("Inserted new RPSL data into the database.");
        return results;
    } catch (error) {
        console.error("Error occurred while scraping RPSL data:", error);
        throw error;
    }
}




module.exports = { scrapeRPSL };
