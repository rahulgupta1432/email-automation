const chalk = require("chalk");
const Email = require("../model/emailModel");
const scraperService = require("../utilis/scraperService");

exports.scrapeAllAgents2 = async function (req, res) {
  try {
    console.log(chalk.blue("Scraping started..."));

    const totalPages = await scraperService.getTotalPages();
    console.log(chalk.yellow("Total pages:"), totalPages);

    let allAgents = [];

    for (let page = 0; page < totalPages; page++) {
      console.log(chalk.cyan("Scraping page:"), page + 1);
      const agents = await scraperService.scrapePage(page);

      for (let i = 0; i < agents.length; i++) {
        const data = agents[i];

        // Save to MongoDB
        if (data.email) {
          await Email.updateOne(
            { email: data.email },
            { $set: data },
            { upsert: true }
          );
        }

        allAgents.push(data);
      }
    }

    console.log(chalk.green("✅ Scraping completed successfully!"));
    res.json({ success: true, total: allAgents.length });

  } catch (err) {
    console.error(chalk.red("❌ Error during scraping:"), err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};



exports.scrapeAllInfo = async function (req, res) {
  try {
    console.log(chalk.blue("Scraping started..."));
    const allAgents = await scraperService.scrapeAllAgents();
    console.log(chalk.green("✅ Scraping completed successfully! Total agents:"), allAgents.length);

    res.json({ success: true, total: allAgents.length });
  } catch (err) {
    console.error(chalk.red("❌ Error during scraping:"), err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};
