const subject = `Application for Trainee Seaman`;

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
    <p>Dear Hiring Manager,</p>

    <p>I hope this email finds you well.</p>

    <p>My name is <strong>Vijay Sahadur Prajapati</strong>, and I am applying for the position of 
    <strong>Trainee Seaman</strong>. I have successfully completed my 
    <strong>General Purpose Rating (GPR)</strong> course in 2024 at Navi Mumbai and I am eager to start my career in the maritime industry.</p>

    <p>I hold the following certifications and documents:</p>
    <ul>
        <li>General Purpose Rating – Certificate No. 20805481012400226 (Issued: 29/06/2024, Navi Mumbai)</li>
        <li>PST, FPFF, EFA, PSSR – Certificate No. 20805461012400412 (Issued: 30/01/2024, Navi Mumbai)</li>
        <li>STSDSD – Certificate No. 20805466212400412 (Issued: 30/01/2024, Navi Mumbai)</li>
        <li>Passport No: Y8154741 (Valid till 21/08/2033)</li>
        <li>Indian CDC: MUM 556936 (Valid till 13/06/2034)</li>
        <li>INDOS No: 23GM9176</li>
        <li>SID Card: M34795517 (Valid till 30/06/2034)</li>
        <li>Yellow Fever Certificate (Issued: 28/06/2024, Lifelong)</li>
        <li>Covid-19 Vaccination Certificate (Valid)</li>
    </ul>

    <p>I have completed my <strong>HSC</strong> in 2023 with 45% from Social Service League Jr. College.  
    I am fluent in <strong>English and Hindi</strong>, and I am highly motivated to begin my sea career with dedication and discipline.</p>

    <p class="highlight">I would be grateful for the opportunity to join your esteemed company as a Trainee Seaman and contribute to its success.</p>

    <p>Thank you for considering my application.</p>

    <p>Best regards,<br>
    Vijay Sahadur Prajapati<br>
    📞 9137789754 / 8169137940<br>
    ✉️ <a href="mailto:vijayprajapati7045@gmail.com">vijayprajapati7045@gmail.com</a><br>
    Address: Room No.30, Sangam Nagar, Near Santoshi Mata Mandir, S.P. Road, Wadala East, Mumbai – 400037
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
<strong>${user.position || "Trainee Seaman"}</strong>. I have successfully completed my 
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
