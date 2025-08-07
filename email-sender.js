const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'obiosanle@gmail.com',
    pass: 'ltawudrpxyhsrjlg' // no spaces!
  }
});

const mailOptions = {
  from: 'obiosanle@gmail.com',
  to: 'obiosanle@gmail.com',
  subject: 'Hello from Node.js!',
  text: 'This is a test email sent from my Node.js checkpoint project.'
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log('Error occurred:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});
