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
    // return res
    //   .status(200)
    //   .json({
    //     success: true,
    //     message: `Email sent to ${to} for ${course.courseTitle}`,
    //   });
  } catch (err) {
    console.error(` Failed to send to ${to}:`, err);
    // return res
    //   .status(400)
    //   .json({ success: false, message: ` Failed to send email to ${to}:` });
  }
};


module.exports =sendCourseEmail