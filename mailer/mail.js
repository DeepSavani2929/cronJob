const nodemailer = require("nodemailer");
const path = require("path");

const { EMAIL_USER, EMAIL_PASS } = process.env;
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

const sendCourseEmail = async (to, course, htmlTemplate) => {
  try {
    await transporter.sendMail({
      from: `"Vision Academy" <${process.env.EMAIL_USER}>`,
      to,
      subject: `New Course Available: ${course.courseTitle}`,
      html: htmlTemplate,
      attachments: [
        {
          filename: path.basename(course.image),
          path: course.image,
          cid: "courseimg",
        },
      ],
    });

    console.log(` Email sent to ${to} for ${course.courseTitle}`);
  } catch (err) {
    console.error(` Failed to send to ${to}:`, err);
  }
};

module.exports = sendCourseEmail;
