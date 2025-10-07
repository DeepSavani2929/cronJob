const cron = require("node-cron");
const courses = require("../data/courses.js");
const userEmails = require("../data/email.js");
const generateCourseEmail = require("../mailer/mailMessage");
const sendCourseEmail = require("../mailer/mail.js");

let currentIndex = 0;
cron.schedule("*/30 * * * *", async () => {
  try {
    const course = courses[currentIndex];
    const htmlTemplate = generateCourseEmail(course);

    console.log(`\n Sending course: ${course.courseTitle}`);

    for (const user of userEmails) {
      await sendCourseEmail(user.email, course, htmlTemplate);
    }

    currentIndex = (currentIndex + 1) % courses.length;
    // console.log(courses.length)
    // console.log(currentIndex)

  } catch (error) {
    console.error(" Error sending course email:", error);
  }
});
