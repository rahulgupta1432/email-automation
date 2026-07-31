const subject = `Application for Trainee OS`;

const emailBody = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Email</title>

<style>
  body {
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 20px;
  }
  .highlight {
    background-color: yellow;
    font-weight: bold;
  }
</style>

</head>

<body>

<p>Dear Sir/Ma'am,</p>

<p>I hope this email finds you well.</p>

<p>
My name is <strong>Rahul Ghurahu Gupta</strong>, and I am applying for the position of 
<strong>Trainee OS</strong>. I have successfully completed my 
<strong>General Purpose Rating (GPR)</strong> course in 2026 at Dehradun and I am eager to begin my career at sea and ready to join immediately.
</p>
<p class="highlight">
I am physically fit, disciplined, and willing to work in challenging marine environments. 
I am committed to learning and contributing effectively to the vessel operations.
</p>

<p>I hold the following certifications and documents:</p>

<ul>
  <li>General Purpose Rating – Certificate No. G2606D04042 / Jun 26/133815 (Issued: 31/07/2026, Dehradun)</li>
  
  <li>PST, FPFF, EFA, PSSR – Certificate No. 1060176101260056 (Issued: 07/05/2026, Dehradun)</li>
  
  <li>STSDSD – Certificate No. 1060176621260058 (Issued: 20/04/2026, Dehradun)</li>
  
  <li>Passport No: C5484083 (Valid till 24/11/2034)</li>
  
  <li>Indian CDC: MUM 653132 (Valid till 24/05/2036)</li>
  
  <li>INDOS No: 25GM8565</li>
  
  <li>SID Card: Applied (Status APPLIED)</li>
  
  <li>Yellow Fever Certificate (Issued: 10/07/2026, Lifelong)</li>
  
  <li>Covid-19 Vaccination Certificate (Valid)</li>
  
  <li>OCTCO – Certificate No. 2010015111260704 (Issued: 23/07/2026, Mumbai)</li>
  
  <li>DC (Basic Oil & Chemical) – Certificate No. COPDGSOAC26199244 (Issued: 30/07/2026, Mumbai)</li>
</ul>

<p>
I have completed my <strong>10th & 12th</strong>.  
I am fluent in <strong>English, Hindi & Marathi</strong>, and I am highly motivated to begin my sea career with dedication and discipline.
</p>

<p class="highlight">
I am ready to join immediately and would sincerely appreciate an opportunity to work as a Trainee OS in your organization.
</p>

<p>Thank you for considering my application.</p>

<p>
Best regards,<br>
<strong>Rahul Ghurahu Gupta</strong><br>
📞 +91-9967729871<br>
✉️ <a href="mailto:rahulkumar058790@gmail.com">rahulkumar058790@gmail.com</a><br>
Address: Room No.80, Sangam Nagar, Salt Pan Road, Antop Hill, Wadala (E), Mumbai - 400037
</p>

</body>
</html>
`;




const getEmailTemplate = (user) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Email</title>

<style>
  body {
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 20px;
  }
  .highlight {
    background-color: yellow;
    font-weight: bold;
  }
</style>

</head>

<body>

<p>Dear Hiring Manager,</p>

<p>I hope this email finds you well.</p>

<p>
My name is <strong>${user.name || "Candidate"}</strong>, and I am applying for the position of 
<strong>${user.rank || "Trainee Seaman"}</strong>. I have successfully completed my 
<strong>General Purpose Rating (GPR)</strong> course in ${user.gprYear || "____"} at ${user.gprLocation || "____"} and I am eager to start my career in the maritime industry.
</p>

<p>I hold the following certifications and documents:</p>

<ul>
  <li>General Purpose Rating – Certificate No. ${user.gprCertNo || "____"} (Issued: ${user.gprIssueDate || "____"}, ${user.gprLocation || "____"})</li>
  
  <li>PST, FPFF, EFA, PSSR – Certificate No. ${user.basicSafetyCertNo || "____"} (Issued: ${user.basicSafetyDate || "____"}, ${user.basicSafetyLocation || "____"})</li>
  
  <li>STSDSD – Certificate No. ${user.stsdsdCertNo || "____"} (Issued: ${user.stsdsdDate || "____"}, ${user.stsdsdLocation || "____"})</li>
  
  <li>Passport No: ${user.passport || "____"} (Valid till ${user.passportExpiry || "____"})</li>
  
  <li>Indian CDC: ${user.cdc || "____"} (Valid till ${user.cdcExpiry || "____"})</li>
  
  <li>INDOS No: ${user.indos || "____"}</li>
  
  <li>SID Card: ${user.sid || "____"} (Valid till ${user.sidExpiry || "____"})</li>
  
  <li>Yellow Fever Certificate (Issued: ${user.yellowFeverDate || "____"}, Lifelong)</li>
  
  <li>Covid-19 Vaccination Certificate (${user.covidStatus || "Valid"})</li>
</ul>

<p>
I have completed my <strong>HSC</strong> in ${user.hscYear || "____"} with ${user.hscPercent || "____"} from ${user.college || "____"}.  
I am fluent in <strong>English and Hindi</strong>, and I am highly motivated to begin my sea career with dedication and discipline.
</p>

<p class="highlight">
I would be grateful for the opportunity to join your esteemed company as a Trainee Seaman and contribute to its success.
</p>

<p>Thank you for considering my application.</p>

<p>
Best regards,<br>
<strong>${user.name || ""}</strong><br>
📞 ${user.phone || ""}<br>
✉️ <a href="mailto:${user.email}">${user.email || ""}</a><br>
Address: ${user.address || ""}
</p>

</body>
</html>
`;
};

module.exports = { subject, emailBody, getEmailTemplate };
