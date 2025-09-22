import nodemailer from "nodemailer";

const createTransporter = () => {
  return nodemailer.createTransporter({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USERNAME,
      pass: process.env.MAIL_PASSWORD,
    },
  });
};

export const sendEmail = (email, subject, text) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: process.env.MAIL_USERNAME,
    to: email,
    subject: subject,
    text: text,
    html: "<b>Hello Dear User, we are happy that you join our family. Kind Regards, iCinema Team.</b>",
  };

  transporter.sendMail(mailOptions, function (err, data) {
    if (err) {
      console.log("Error " + err);
    } else {
      console.log("Email sent successfully");
    }
  });
};

export const sendOTP = (email, otp) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: process.env.MAIL_USERNAME,
    to: email,
    subject: "iCinema - Email Verification OTP",
    html: `<h3>Your OTP for email verification is: <b>${otp}</b></h3><p>This OTP will expire in 10 minutes.</p>`,
  };

  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, function (err, data) {
      if (err) {
        console.log("Error " + err);
        reject(err);
      } else {
        console.log("OTP sent successfully");
        resolve(data);
      }
    });
  });
};
