
const { google } = require("googleapis");
const path = require("path");
require("dotenv").config();
const Table = require("cli-table3");
async function fetchGoogleSheetData() {
  try {
    // 1. Service account JSON file
  
const auth = new google.auth.GoogleAuth({
  keyFile: path.join(
    __dirname,
    "..",
    "config",
    "seaconnect-511707-00643d9b2c29.json"
  ),
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets",
  ],
});


    // 2. Google Sheets API connection
    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    // 3. Replace with your actual Spreadsheet ID
    const spreadsheetId = process.env.spreadsheetId;

    // 4. Replace with your actual response tab name
    const range = "'Form Responses 1'!A1:ZZ";

    // 5. Fetch all populated rows and columns in the range
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range,
    });

    const rows = response.data.values || [];

    if (rows.length === 0) {
      console.log("Sheet connected, but no data found.");
      return;
    }

    // First row contains column headings
    const headers = rows[0];

    // Convert each response row into an object
    const candidates = rows.slice(1).map((row) => {
      return Object.fromEntries(
        headers.map((header, index) => [
          header,
          row[index] || "",
        ])
      );
    });

    console.log("Google Sheet connected successfully!");
    console.log("Total candidate responses:", candidates.length);

    // Display only basic fields for testing
    
console.log("\n");
console.log("==========================================================");
console.log("          SEACONNECT - CANDIDATE DATABASE");
console.log("==========================================================");
console.log(`Total Candidates: ${candidates.length}`);

// Normalize headings to remove extra spaces and HTML artifacts
const normalize = (value) =>
  String(value ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/&#x20;/gi, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

const cleanHeaders = headers.map(normalize);

// Table display helper
function printTable(title, fields, candidate) {
  const table = new Table({
    head: ["FIELD", "DETAILS"],
    colWidths: [38, 62],
    wordWrap: true,
    wrapOnWordBoundary: false,
    style: {
      head: ["cyan", "bold"],
      border: ["gray"],
    },
  });

  fields.forEach((field) => {
    const index = cleanHeaders.indexOf(normalize(field));
    if (index === -1) return;

    const value = String(candidate[headers[index]] ?? "").trim();

    table.push([
      normalize(field),
      value || "Not provided",
    ]);
  });

  console.log(`\n\n========== ${title} ==========`);
  console.log(table.toString());
}

candidates.forEach((candidate, index) => {
  const get = (field) => {
    const i = cleanHeaders.indexOf(normalize(field));
    return i === -1 ? "" : candidate[headers[i]] || "";
  };

  console.log("\n");
  console.log("##########################################################");
  console.log(` CANDIDATE ${index + 1}: ${get("Full Name") || "Name not provided"}`);
  console.log("##########################################################");

  // 1. Personal details
  // printTable("PERSONAL DETAILS", [
  //   "Timestamp",
  //   "Full Name",
  //   "Applying Rank",
  //   "Mobile Number",
  //   "Email Address",
  //   "Full Address",
  //   "Education & Qualification",
  //   "Languages Known",
  //   "Ready to Join",
  // ], candidate);

  // 2. Maritime course and STCW certificates
  // printTable("MARITIME & STCW CERTIFICATES", [
  //   "Maritime Course Completion Year",
  //   "Course Certificate Number",
  //   "Course Certificate Issue Date",
  //   "Course Certificate Issue Place",
  //   "STCW Certificate Number",
  //   "STCW Certificate Issue Date",
  //   "STCW Certificate Issue Place",
  //   "STSDSD Certificate Number",
  //   "STSDSD Certificate Issue Date",
  //   "STSDSD Certificate Issue Place",
  // ], candidate);

  // 3. Passport and seafarer documents
  // printTable("PASSPORT & SEAFARER DOCUMENTS", [
  //   "Passport Number",
  //   "Passport Valid Till",
  //   "Indian CDC Number",
  //   "Indian CDC Valid Till",
  //   "INDOS Number",
  //   "SID Number",
  //   "Yellow Fever Issue Date",
  //   "COVID-19 Vaccination Certificate Status",
  // ], candidate);

  // 4. Additional certificates
  // printTable("ADDITIONAL CERTIFICATES", [
  //   "OCTCO Certificate Number or Do you have any additional certificates?",
  //   "Certificate Issue Date",
  //   "Certificate Issue Place",
  //   "DC (Basic Oil & Chemical) Or Other Certificate Number",
  //   "DC Certificate Issue Date",
  //   "DC Certificate Issue Place",
  // ], candidate);

  // 5. Resume
  // printTable("RESUME DETAILS", [
  //   "Upload Latest Resume (PDF)",
  // ], candidate);
});

console.log("\n");
console.log("==========================================================");
console.log(`REPORT COMPLETED | TOTAL CANDIDATES: ${candidates.length}`);
console.log("==========================================================\n");

  } catch (error) {
    console.error("Google Sheet connection failed:");
    console.error(error.message);
  }
}

module.exports={
    fetchGoogleSheetData
}
// fetchGoogleSheetData();
